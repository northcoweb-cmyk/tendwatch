import { Magnetic } from "@/components/site/magnetic";

const LINKS = [
  { href: "#design", label: "Design" },
  { href: "#breakdown", label: "Inside" },
  { href: "#taps", label: "Taps" },
  { href: "#use-cases", label: "Use cases" },
  { href: "#conversations", label: "In action" },
  { href: "#ai", label: "AI" },
  { href: "#privacy", label: "Privacy" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/60 bg-white/70 shadow-[inset_0_-1px_0_rgba(255,255,255,0.7)] backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
        <a href="#" className="text-[20px] font-semibold tracking-[-0.05em]">
          tend.
        </a>
        <nav className="hidden items-center gap-8 text-[13px] text-muted md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors duration-300 hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <Magnetic>
          <a
            href="#waitlist"
            className="inline-flex rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-white transition-transform duration-200 active:scale-[0.98]"
          >
            Join waitlist
          </a>
        </Magnetic>
      </div>
    </header>
  );
}
