import Link from "next/link";
import { Logo } from "@/components/site/logo";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <div className="mx-auto max-w-2xl px-6 py-16 md:py-24">
        <Link href="/" aria-label="tend. home" className="text-[24px]">
          <Logo />
        </Link>
        <div className="mt-12 rounded-2xl border border-ink/15 bg-ink/[0.03] px-5 py-4 text-sm">
          <strong>Draft, pending legal review.</strong> This page is a working draft and is not final.
        </div>
        <h1 className="mt-10 text-5xl font-medium tracking-[-0.04em]">{title}</h1>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/45">Last updated {updated}</p>
        <div className="mt-12 space-y-6 text-[16px] leading-relaxed text-ink/75 [&_h2]:mt-12 [&_h2]:text-xl [&_h2]:font-medium [&_h2]:tracking-tight [&_h2]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
          {children}
        </div>
      </div>
    </main>
  );
}
