import fs from "node:fs";
import path from "node:path";
import { ProductImage } from "@/components/site/product-image";
import { Reveal } from "@/components/site/reveal";
import { Turntable, type TurntableManifest } from "@/components/site/turntable";

/** Reads public/turntable/manifest.json (made by `npm run turntable`). */
function readManifest(): TurntableManifest | null {
  try {
    const file = path.join(process.cwd(), "public", "turntable", "manifest.json");
    return JSON.parse(fs.readFileSync(file, "utf8")) as TurntableManifest;
  } catch {
    return null;
  }
}

export function Spin() {
  const manifest = readManifest();
  return (
    <section id="spin" className="bg-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 pb-6 pt-16 md:grid-cols-[1fr_1.6fr] md:pb-32 md:pt-32 md:items-center md:gap-16 md:py-32">
        <div>
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">360 view</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="display mt-4 max-w-[12ch] text-4xl tracking-tighter md:text-6xl">Turn it over in your hands.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[40ch] text-[16px] leading-relaxed text-muted">
              One continuous band, thicker only where the electronics sit. Drag to see it from every side.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          {manifest ? (
            <Turntable manifest={manifest} className="mx-auto w-full max-w-[720px]" />
          ) : (
            <ProductImage tone="black" sizes="(min-width: 768px) 720px, 90vw" className="mx-auto w-full max-w-[560px]" />
          )}
        </Reveal>
      </div>
    </section>
  );
}
