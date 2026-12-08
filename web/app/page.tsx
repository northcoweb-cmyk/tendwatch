import { MotionProvider } from "@/components/site/motion-provider";
import ColorwayShowcase from "@/components/ui/spatial-product-showcase";
import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { LedStory } from "@/components/site/led-story";
import { Breakdown, FinalCta, Footer, PrivacyStrip, WorksWith } from "@/components/site/sections";

export default function Home() {
  return (
    <MotionProvider>
      <Nav />
      <main>
        <Hero />
        <section id="design" aria-label="Colorways">
          <ColorwayShowcase />
        </section>
        <Breakdown />
        <LedStory />
        <WorksWith />
        <PrivacyStrip />
        <FinalCta />
      </main>
      <Footer />
    </MotionProvider>
  );
}
