"use client";

import { memo, useEffect, useRef, useState } from "react";
import { HandGrabbingIcon } from "@phosphor-icons/react";

export type TurntableManifest = {
  count: number;
  width: number;
  height: number;
  pattern: string; // e.g. "/turntable/frame-{n}.webp"
  pad: number;
  /** false when the clip is less than a full turn: stop at the ends instead of wrapping */
  loop?: boolean;
  /** how far the clip turns, for screen readers */
  degrees?: number;
};

/**
 * Drag-to-spin product viewer. Frames come from a turntable video
 * (scripts/turntable.mjs). Everything continuous (drag, inertia, auto-spin)
 * runs in refs + requestAnimationFrame and draws to a canvas, so React never
 * re-renders while it moves.
 */
export const Turntable = memo(function Turntable({
  manifest,
  className,
  poster = false,
}: {
  manifest: TurntableManifest;
  className?: string;
  /** Show the first frame right away (no loading bar) until all frames are ready. Use in the hero. */
  poster?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(0); // frames loaded, for the progress bar
  const [hintGone, setHintGone] = useState(false);
  const ready = loaded >= manifest.count;

  // Load every frame up front (decoded), so scrubbing never flickers
  const frames = useRef<HTMLImageElement[]>([]);
  useEffect(() => {
    let cancelled = false;
    let done = 0;
    const imgs = Array.from({ length: manifest.count }, (_, i) => {
      const img = new Image();
      img.decoding = "async";
      img.src = manifest.pattern.replace("{n}", String(i + 1).padStart(manifest.pad, "0"));
      const finish = () => {
        if (cancelled) return;
        done += 1;
        // Update progress in coarse steps to keep renders rare
        if (done === manifest.count || done % 8 === 0) setLoaded(done);
      };
      img.decode().then(finish, finish);
      return img;
    });
    frames.current = imgs;
    return () => {
      cancelled = true;
    };
  }, [manifest]);

  useEffect(() => {
    if (!ready) return;
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const N = manifest.count;
    const loop = manifest.loop !== false;
    const degrees = manifest.degrees ?? 360;
    let idleDir = 1; // ping-pong direction when the clip does not loop
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pos = 0; // target frame position (fractional), moved by input
    let shown = 0; // what is on screen; eases toward pos every frame
    let velocity = 0; // frames per ms
    let dragging = false;
    let lastX = 0;
    let lastT = 0;
    let lastInteraction = -Infinity;
    let visible = true;
    let raf = 0;
    let drawn = -1; // last drawn frame, to skip identical redraws

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = wrap.clientWidth;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round((w * manifest.height) / manifest.width * dpr);
      drawn = -1;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(wrap);

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.1 });
    io.observe(wrap);

    // Without a loop, keep pos inside the clip and stop any momentum at the ends
    const clamp = () => {
      if (loop) return;
      if (pos < 0) { pos = 0; velocity = 0; }
      if (pos > N - 1) { pos = N - 1; velocity = 0; }
    };

    const wrapIndex = (i: number) => (loop ? ((i % N) + N) % N : Math.min(Math.max(i, 0), N - 1));

    // Draw the single nearest frame (no blending: blending two frames looks blurry).
    // Smoothness comes from using every video frame plus the eased `shown` value.
    const draw = () => {
      const i = wrapIndex(Math.round(shown));
      if (i === drawn) return;
      drawn = i;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(frames.current[i], 0, 0, canvas.width, canvas.height);
      wrap.setAttribute("aria-valuenow", String(Math.round((i / (loop ? N : N - 1)) * degrees)));
    };

    // Idle speed in frames per ms: about 18 degrees per second, whatever the frame count
    const idleSpeed = (N / degrees) * 0.018;

    // Dragging across the full width = one full turn
    const framesPerPx = () => N / Math.max(wrap.clientWidth, 1);

    let prev = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - prev, 50);
      prev = now;
      if (!dragging) {
        if (Math.abs(velocity) > 0.0005) {
          pos += velocity * dt;
          velocity *= Math.pow(0.94, dt / 16); // inertia decay
        } else if (!reduced && visible && now - lastInteraction > 2500) {
          // gentle idle spin; without a loop it sweeps back and forth
          pos += dt * idleSpeed * idleDir;
          if (!loop && (pos >= N - 1 || pos <= 0)) idleDir *= -1;
        }
      }
      clamp();
      // Critically damped follow: smooths out jittery pointer input and low frame rates
      shown += (pos - shown) * (1 - Math.exp(-dt / 55));
      if (Math.abs(pos - shown) < 0.002) shown = pos;
      draw();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onDown = (e: PointerEvent) => {
      dragging = true;
      velocity = 0;
      lastX = e.clientX;
      lastT = performance.now();
      lastInteraction = lastT;
      wrap.setPointerCapture(e.pointerId);
      setHintGone(true);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const dx = e.clientX - lastX;
      const delta = -dx * framesPerPx();
      pos += delta;
      clamp();
      const dt = Math.max(now - lastT, 1);
      velocity = velocity * 0.6 + (delta / dt) * 0.4;
      lastX = e.clientX;
      lastT = now;
      lastInteraction = now;
    };
    const onUp = (e: PointerEvent) => {
      dragging = false;
      lastInteraction = performance.now();
      if (wrap.hasPointerCapture(e.pointerId)) wrap.releasePointerCapture(e.pointerId);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      velocity = 0;
      pos += (e.key === "ArrowRight" ? 1 : -1) * Math.max(1, Math.round((N * 10) / degrees)); // about 10 degrees
      clamp();
      lastInteraction = performance.now();
      setHintGone(true);
    };

    wrap.addEventListener("pointerdown", onDown);
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerup", onUp);
    wrap.addEventListener("pointercancel", onUp);
    wrap.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener("pointerdown", onDown);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerup", onUp);
      wrap.removeEventListener("pointercancel", onUp);
      wrap.removeEventListener("keydown", onKey);
    };
  }, [ready, manifest]);

  const pct = Math.round((loaded / manifest.count) * 100);

  return (
    <div className={className}>
      <div
        ref={wrapRef}
        role="slider"
        tabIndex={0}
        aria-label="Rotate the bracelet. Drag or use the arrow keys."
        aria-valuemin={0}
        aria-valuemax={manifest.degrees ?? 360}
        aria-valuenow={0}
        className="relative w-full cursor-grab touch-pan-y select-none outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-ink/20 rounded-[2rem]"
        style={{ aspectRatio: `${manifest.width} / ${manifest.height}` }}
      >
        {/* Feather all four edges so the video's backdrop never shows as a box */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent), linear-gradient(to bottom, transparent, #000 7%, #000 93%, transparent)",
            maskComposite: "intersect",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent), linear-gradient(to bottom, transparent, #000 7%, #000 93%, transparent)",
            WebkitMaskComposite: "source-in",
          }}
        />

        {!ready && poster ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={manifest.pattern.replace("{n}", "1".padStart(manifest.pad, "0"))}
            alt=""
            fetchPriority="high"
            className="absolute inset-0 h-full w-full select-none"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent), linear-gradient(to bottom, transparent, #000 7%, #000 93%, transparent)",
              maskComposite: "intersect",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent), linear-gradient(to bottom, transparent, #000 7%, #000 93%, transparent)",
              WebkitMaskComposite: "source-in",
            }}
            draggable={false}
          />
        ) : null}

        {!ready && !poster ? (
          <div className="absolute inset-0 grid place-items-center">
            <div className="w-40">
              <div className="h-1 overflow-hidden rounded-full bg-tile">
                <div className="h-full rounded-full bg-ink transition-[width] duration-300" style={{ width: `${pct}%` }} />
              </div>
              <p className="mt-3 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Loading 360 view
              </p>
            </div>
          </div>
        ) : null}
      </div>

      <p
        className={`mt-1 flex items-center justify-center gap-2 text-[13px] text-muted transition-opacity md:mt-4 duration-500 ${
          hintGone ? "opacity-0" : "opacity-100"
        }`}
        aria-hidden
      >
        <HandGrabbingIcon size={16} weight="regular" />
        Drag to spin
      </p>
    </div>
  );
});
