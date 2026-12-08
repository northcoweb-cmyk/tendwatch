#!/usr/bin/env node
/**
 * Turn a 360° turntable video into an image sequence for the drag-to-spin viewer.
 *
 *   npm run turntable -- <video.mp4> [--frames 72] [--start 0] [--end <seconds>] [--width 1000]
 *
 * --start / --end: trim to exactly one full rotation (the frame at --end should
 *                  look like the frame at --start). Without --end it is found automatically.
 * --no-loop:       the clip is less than a full turn; the viewer stops at both ends.
 * --degrees 250:   how far the clip turns (shown to screen readers). Default 360.
 * --crop 800x720:  keep a centered region of the video, in source pixels.
 * --white auto:    brighten so the studio background becomes pure white
 *                  ("auto" samples the frame edges, or pass a value like 222, or "off").
 * Writes public/turntable/frame-001.webp ... and public/turntable/manifest.json.
 */
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import ffmpegPath from "ffmpeg-static";
import sharp from "sharp";

const args = process.argv.slice(2);
const input = args.find((a) => !a.startsWith("--") && !/^\d/.test(a));
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? Number(args[i + 1]) : def;
};

if (!input || !fs.existsSync(input)) {
  console.error("Usage: npm run turntable -- <video.mp4> [--frames 72] [--start 0] [--end 8] [--width 1000]");
  process.exit(1);
}

const FRAMES = opt("frames", 72);
const WIDTH = opt("width", 1000);
const start = opt("start", 0);
const NO_LOOP = args.includes("--no-loop");
const DEGREES = opt("degrees", 360);
const flag = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : def;
};
const CROP = flag("crop", null);
const WHITE = flag("white", "auto");

// Read the clip duration from ffmpeg's banner
const probe = spawnSync(ffmpegPath, ["-hide_banner", "-i", input], { encoding: "utf8" });
const m = /Duration: (\d+):(\d+):([\d.]+)/.exec(probe.stderr || "");
const duration = m ? Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) : null;
if (!duration && !args.includes("--end")) {
  console.error("Could not read the video length. Pass --end <seconds>.");
  process.exit(1);
}

/**
 * Auto-loop: sample the clip at 24fps in tiny grayscale, then
 *  1. find where the product looks most like the first frame again (one full turn),
 *  2. flag any sudden jump (a cut or cross-fade) before that point.
 */
async function analyze() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "turntable-scan-"));
  execFileSync(ffmpegPath, [
    "-hide_banner", "-loglevel", "error", "-ss", String(start), "-i", input,
    "-vf", "fps=24,scale=96:-1,format=gray", path.join(dir, "s-%04d.png"),
  ]);
  const names = fs.readdirSync(dir).filter((f) => f.endsWith(".png")).sort();
  const px = await Promise.all(names.map((n) => sharp(path.join(dir, n)).raw().toBuffer()));
  fs.rmSync(dir, { recursive: true, force: true });
  const diff = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]); return s / a.length; };

  const steps = px.slice(1).map((p, i) => diff(p, px[i]));
  const sorted = [...steps].sort((a, b) => a - b);
  const median = sorted[Math.floor(sorted.length / 2)] || 0;

  // Best match to frame 0, searching only after 40% of the clip (so we skip the start)
  let best = -1, bestScore = Infinity;
  for (let i = Math.floor(px.length * 0.4); i < px.length; i++) {
    const d = diff(px[i], px[0]);
    if (d < bestScore) { bestScore = d; best = i; }
  }
  const jumps = steps
    .map((d, i) => ({ d, t: (i + 1) / 24 }))
    .filter(({ d, t }) => t <= best / 24 && d > Math.max(median * 4, 2));
  return { loopAt: start + best / 24, bestScore, median, jumps };
}

let end = opt("end", NaN);
if (!Number.isFinite(end) && NO_LOOP) end = duration;
if (!Number.isFinite(end)) {
  const a = await analyze();
  end = a.loopAt;
  console.log(`Auto-loop: one full turn ends at ${end.toFixed(2)}s (match score ${a.bestScore.toFixed(1)}, lower is better).`);
  if (a.jumps.length) {
    console.warn(
      `WARNING: sudden jump at ${a.jumps.map((j) => (start + j.t).toFixed(2) + "s").join(", ")}. ` +
        "The video probably cuts or cross-fades before finishing the turn. Regenerate it, or pass --end manually.",
    );
  }
  if (a.bestScore > 12) console.warn("WARNING: no frame closely matches the start. The video may not complete a full turn.");
}
if (end <= start) {
  console.error("--end must be after --start.");
  process.exit(1);
}

const span = end - start;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "turntable-"));
console.log(`Extracting ${FRAMES} frames from ${start}s to ${end.toFixed(2)}s ...`);

// One frame per (span / FRAMES) seconds. The last frame stops one step short of --end,
// so frame 1 and frame N+1 (= frame 1 again) never both appear: the loop is seamless.
execFileSync(
  ffmpegPath,
  [
    "-hide_banner",
    "-loglevel", "error",
    "-ss", String(start),
    "-t", String(span),
    "-i", input,
    "-vf", `fps=${FRAMES / span}`,
    "-frames:v", String(FRAMES),
    path.join(tmp, "f-%03d.png"),
  ],
  { stdio: "inherit" },
);

const outDir = path.join(process.cwd(), "public", "turntable");
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const files = fs.readdirSync(tmp).filter((f) => f.endsWith(".png")).sort();

// Crop region (centered) and background whitening factor, decided from the first frame
const first = await sharp(path.join(tmp, files[0])).raw().toBuffer({ resolveWithObject: true });
const SW = first.info.width;
const SH = first.info.height;
let region = null;
if (CROP) {
  const [cw, ch] = CROP.split("x").map(Number);
  const w = Math.min(cw, SW);
  const h = Math.min(ch, SH);
  region = { left: Math.round((SW - w) / 2), top: Math.round((SH - h) / 2), width: w, height: h };
}
let gain = 1;
if (WHITE !== "off") {
  let white = Number(WHITE);
  if (!Number.isFinite(white)) {
    // Darkest of the border samples, so the whole backdrop clears to white
    const C = first.info.channels;
    const r = region ?? { left: 0, top: 0, width: SW, height: SH };
    const lum = (x, y) => {
      const i = (y * SW + x) * C;
      return Math.min(first.data[i], first.data[i + 1], first.data[i + 2]);
    };
    const samples = [];
    for (let k = 0; k <= 20; k++) {
      const fx = r.left + Math.round((r.width - 1) * (k / 20));
      const fy = r.top + Math.round((r.height - 1) * (k / 20));
      samples.push(lum(fx, r.top + 2), lum(fx, r.top + r.height - 3), lum(r.left + 2, fy), lum(r.left + r.width - 3, fy));
    }
    samples.sort((a, b) => a - b);
    white = samples[Math.floor(samples.length * 0.1)];
  }
  gain = Math.min(255 / Math.max(white, 1), 1.4);
  console.log(`Whitening background (white point ${Math.round(255 / gain)}, gain ${gain.toFixed(3)}).`);
}

let width = 0;
let height = 0;
for (let i = 0; i < files.length; i++) {
  const out = path.join(outDir, `frame-${String(i + 1).padStart(3, "0")}.webp`);
  let img = sharp(path.join(tmp, files[i]));
  if (region) img = img.extract(region);
  if (gain !== 1) img = img.linear(gain, 0);
  const info = await img
    .resize({ width: WIDTH, withoutEnlargement: true })
    .webp({ quality: 90, smartSubsample: true })
    .toFile(out);
  width = info.width;
  height = info.height;
}
fs.rmSync(tmp, { recursive: true, force: true });

const manifest = {
  count: files.length,
  width,
  height,
  pattern: "/turntable/frame-{n}.webp",
  pad: 3,
  loop: !NO_LOOP,
  degrees: DEGREES,
};
fs.writeFileSync(path.join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2));
const kb = fs.readdirSync(outDir).reduce((s, f) => s + fs.statSync(path.join(outDir, f)).size, 0) / 1024;
console.log(`Wrote ${files.length} frames (${width}x${height}, ${Math.round(kb)} KB total) to public/turntable/`);
