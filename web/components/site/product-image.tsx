import Image from "next/image";
import { cn } from "@/lib/utils";
import blackRender from "@/public/renders/bracelet-black.webp";
import whiteRender from "@/public/renders/bracelet-white.webp";

export type Tone = "black" | "white";

const RENDERS = {
  black: { src: blackRender, led: { x: 68.4, y: 43.8 }, off: "#1b1b1b" },
  white: { src: whiteRender, led: { x: 68.2, y: 43.6 }, off: "#e9e9e9" },
} as const;

/**
 * Real concept render. `led` recolors the LED dot (illustrative states);
 * "off" shows it dark. Renders sit on pure white, so on gray tiles use
 * `blend` to drop the white box (mix-blend-multiply).
 */
export function ProductImage({
  tone,
  led,
  blend = false,
  priority = false,
  className,
  sizes = "(min-width: 768px) 50vw, 90vw",
}: {
  tone: Tone;
  led?: string | "off";
  blend?: boolean;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  const r = RENDERS[tone];
  return (
    <div className={cn("relative", className)}>
      <Image
        src={r.src}
        alt={`${tone === "black" ? "Black" : "White"} Tend bracelet, concept render`}
        priority={priority}
        sizes={sizes}
        placeholder="empty"
        className={cn("h-auto w-full select-none", blend && "mix-blend-multiply")}
        // Feather the edges so the render's near-white backdrop melts into the page
        style={{
          maskImage: "radial-gradient(closest-side, #000 62%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(closest-side, #000 62%, transparent 100%)",
        }}
        draggable={false}
      />
      {led ? (
        <span
          aria-hidden
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${r.led.x}%`, top: `${r.led.y}%`, width: "3.4%", aspectRatio: "1" }}
        >
          {led === "off" ? (
            <>
              {/* Cover the render's baked-in glow, then draw a dark lens */}
              <span className="absolute -inset-[90%] rounded-full blur-[6px]" style={{ background: r.off }} />
              <span className="absolute inset-[6%] rounded-full" style={{ background: r.off, boxShadow: "inset 0 0 2px rgba(255,255,255,0.25)" }} />
            </>
          ) : (
            <>
              <span
                className="absolute -inset-[120%] rounded-full blur-md transition-colors duration-700"
                style={{ background: led, opacity: 0.35 }}
              />
              <span
                className="absolute inset-[4%] rounded-full transition-colors duration-700"
                style={{ background: led, boxShadow: `0 0 8px 2px ${led}` }}
              />
              <span className="absolute left-[30%] top-[26%] h-[28%] w-[28%] rounded-full bg-white/80" />
            </>
          )}
        </span>
      ) : null}
    </div>
  );
}

export function ConceptTag({
  children = "Concept render",
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted",
        className,
      )}
    >
      <span className="h-1 w-1 rounded-full bg-current" />
      {children}
    </span>
  );
}
