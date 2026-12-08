const LINKS = [
  { href: "#design", label: "Design" },
  { href: "#breakdown", label: "Inside" },
  { href: "#taps", label: "Taps" },
  { href: "#ai", label: "AI" },
  { href: "#privacy", label: "Privacy" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.06] bg-white/75 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between px-6">
        <a href="#" className="text-[20px] font-semibold tracking-[-0.05em]">
          tend.
        </a>
        <nav className="hidden items-center gap-7 text-[12px] text-ink/80 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#waitlist"
          className="rounded-full bg-ink px-3.5 py-1.5 text-[12px] font-medium text-white transition-colors hover:bg-black"
        >
          Join waitlist
        </a>
      </div>
    </header>
  );
}
