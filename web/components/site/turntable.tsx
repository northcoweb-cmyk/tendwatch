"use client";

import { memo, useEffect, useRef, useState } from "react";
import { HandGrabbingIcon } from "@phosphor-icons/react";

export type TurntableManifest = {
  count: number;
  width: number;
  height: number;
  pattern: string; // e.g. "/turntable/frame-{n}.webp"
  pad: number;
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
}: {
  manifest: TurntableManifest;
  className?: string;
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
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pos = 0; // fractional frame index
    let velocity = 0; // frames per ms
    let dragging = false;
    let lastX = 0;
    let lastT = 0;
    let lastInteraction = -Infinity;
    let visible = true;
    let raf = 0;
    let drawn = -1;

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

    const draw = () => {
      const i = ((Math.round(pos) % N) + N) % N;
      if (i === drawn) return;
      drawn = i;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(frames.current[i], 0, 0, canvas.width, canvas.height);
      wrap.setAttribute("aria-valuenow", String(Math.round((i / N) * 360)));
    };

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
          pos += dt * 0.006; // gentle idle spin
        }
      }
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
      pos += e.key === "ArrowRight" ? N / 36 : -N / 36; // 10 degrees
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
        aria-valuemax={360}
        aria-valuenow={0}
        className="relative w-full cursor-grab touch-pan-y select-none outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-ink/20 rounded-[2rem]"
        style={{ aspectRatio: `${manifest.width} / ${manifest.height}` }}
      >
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        {!ready ? (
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
        className={`mt-4 flex items-center justify-center gap-2 text-[13px] text-muted transition-opacity duration-500 ${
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
