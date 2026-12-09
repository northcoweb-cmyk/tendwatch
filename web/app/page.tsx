import { MotionProvider } from "@/components/site/motion-provider";
import ColorwayShowcase from "@/components/ui/spatial-product-showcase";
import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { LedStory } from "@/components/site/led-story";
import { Spin } from "@/components/site/spin";
import { UseCases } from "@/components/site/use-cases";
import { Conversations } from "@/components/site/conversations";
import { Breakdown, FinalCta, Footer, PrivacyStrip, WorksWith } from "@/components/site/sections";

export default function Home() {
  return (
    <MotionProvider>
      <Nav />
      <main>
        <Hero />
        <Spin />
        <section id="design" aria-label="Colorways">
          <ColorwayShowcase />
        </section>
        <Breakdown />
        <LedStory />
        <UseCases />
        <Conversations />
        <WorksWith />
        <PrivacyStrip />
        <FinalCta />
      </main>
      <Footer />
    </MotionProvider>
  );
}
