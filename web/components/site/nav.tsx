import { Logo } from "@/components/site/logo";

const LINKS = [
  { href: "#how", label: "How it works" },
  { href: "#taps", label: "Taps" },
  { href: "#modes", label: "Modes" },
  { href: "#privacy", label: "Privacy" },
  { href: "#specs", label: "Specs" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.06] bg-white/75 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between px-6">
        <a href="#" aria-label="tend. home" className="text-[20px]">
          <Logo />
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
