import { MotionProvider } from "@/components/site/motion-provider";
import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { readTurntableManifest } from "@/lib/turntable-manifest";
import { LedStory } from "@/components/site/led-story";
import { Conversations } from "@/components/site/conversations";
import { Talk } from "@/components/site/talk";
import { Breakdown, FinalCta, Footer, PrivacyStrip, WorksWith } from "@/components/site/sections";

export default function Home() {
  const manifest = readTurntableManifest();
  return (
    <MotionProvider>
      <Nav />
      <main>
        <Hero manifest={manifest} />
        <Breakdown />
        <LedStory />
        <Talk />
        <Conversations />
        <WorksWith />
        <PrivacyStrip />
        <FinalCta />
      </main>
      <Footer />
    </MotionProvider>
  );
}
