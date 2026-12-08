import { MotionProvider } from "@/components/site/motion-provider";
import ColorwayShowcase from "@/components/ui/spatial-product-showcase";
import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { ScrollText } from "@/components/site/scroll-text";
import { LedStory } from "@/components/site/led-story";
import { Faq, FinalCta, Footer, HowItWorks, Inside, Modes, Privacy, Specs } from "@/components/site/sections";

export default function Home() {
  return (
    <MotionProvider>
      <Nav />
      <main>
        <Hero />

        <section className="bg-white">
          <div className="mx-auto max-w-5xl px-6 py-28 md:py-44">
            <ScrollText
              className="display text-[clamp(2rem,4.6vw,3.9rem)] leading-[1.08]"
              text="Your AI is brilliant. It just has no idea where you are, how you slept, or what you're in the middle of. Tend closes that gap without asking you to log a single thing."
            />
          </div>
        </section>

        <HowItWorks />
        <LedStory />
        <section id="colorways" aria-label="Colorways">
          <ColorwayShowcase />
        </section>
        <Inside />
        <Modes />
        <Privacy />
        <Specs />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </MotionProvider>
  );
}
