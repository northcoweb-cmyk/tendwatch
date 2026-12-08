import { cn } from "@/lib/utils";

/**
 * tend. logo
 * Mark: a thin ring (the band) with one small light on it (the LED).
 * Wordmark: "tend" with the period drawn as that same light.
 */

export const LED = "#22c993";

export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("h-7 w-7", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <circle cx="16" cy="16" r="10.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
      {/* LED sits on the band at about two o'clock, with a knockout so it reads as its own part */}
      <circle cx="25.1" cy="10.75" r="4.6" fill="var(--paper, #fff)" />
      <circle cx="25.1" cy="10.75" r="3" fill={LED} />
    </svg>
  );
}

export function Logo({ className, mark = true }: { className?: string; mark?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-ink", className)} aria-label="tend.">
      {mark ? <LogoMark className="h-[1.35em] w-[1.35em]" /> : null}
      <span aria-hidden className="inline-flex items-baseline font-semibold leading-none tracking-[-0.055em]">
        tend
        <span
          className="ml-[0.06em] inline-block h-[0.2em] w-[0.2em] rounded-full"
          style={{ background: LED }}
        />
      </span>
    </span>
  );
}
