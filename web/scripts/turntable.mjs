#!/usr/bin/env node
/**
 * Turn a 360° turntable video into an image sequence for the drag-to-spin viewer.
 *
 *   npm run turntable -- <video.mp4> [--frames 72] [--start 0] [--end <seconds>] [--width 1000]
 *
 * --start / --end: trim to exactly one full rotation (the frame at --end should
 *                  look like the frame at --start). Defaults to the whole clip.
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

// Read the clip duration from ffmpeg's banner
const probe = spawnSync(ffmpegPath, ["-hide_banner", "-i", input], { encoding: "utf8" });
const m = /Duration: (\d+):(\d+):([\d.]+)/.exec(probe.stderr || "");
const duration = m ? Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) : null;
const end = opt("end", duration ?? NaN);
if (!Number.isFinite(end) || end <= start) {
  console.error("Could not read the video length. Pass --end <seconds>.");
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
let width = 0;
let height = 0;
for (let i = 0; i < files.length; i++) {
  const out = path.join(outDir, `frame-${String(i + 1).padStart(3, "0")}.webp`);
  const info = await sharp(path.join(tmp, files[i]))
    .resize({ width: WIDTH, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(out);
  width = info.width;
  height = info.height;
}
fs.rmSync(tmp, { recursive: true, force: true });

const manifest = { count: files.length, width, height, pattern: "/turntable/frame-{n}.webp", pad: 3 };
fs.writeFileSync(path.join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2));
const kb = fs.readdirSync(outDir).reduce((s, f) => s + fs.statSync(path.join(outDir, f)).size, 0) / 1024;
console.log(`Wrote ${files.length} frames (${width}x${height}, ${Math.round(kb)} KB total) to public/turntable/`);
