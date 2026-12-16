import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { HeroStats } from "@/components/sections/proof";
import { JourneySection } from "@/components/sections/journey";
import { WorkSection } from "@/components/sections/work";
import { AboutSection } from "@/components/sections/about";
import { ContactSection } from "@/components/sections/contact";
import { LanternThread } from "@/components/scenery/lantern-thread";

/**
 * Hero, the numbers on a black band below it, the journey book, work, a short about card,
 * then contact. Testimonials live on their own page, linked from the nav.
 */
export default function Home() {
  return (
    <>
      <Nav intro />
      <main id="main" className="relative">
        <Hero />
        <HeroStats />
        {/* Ink ground of the hero eases into rice paper */}
        <div className="h-8 bg-gradient-to-b from-ink to-paper md:h-10" aria-hidden="true" />
        <JourneySection />
        <WorkSection />
        <AboutSection />
        <ContactSection />
        <LanternThread />
      </main>
    </>
  );
}
