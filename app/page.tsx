import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { ProofBar } from "@/components/sections/proof";
import { JourneySection } from "@/components/sections/journey";
import { WorkSection } from "@/components/sections/work";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { AboutSection } from "@/components/sections/about";
import { ContactSection } from "@/components/sections/contact";
import { LanternThread } from "@/components/scenery/lantern-thread";

/** Hero, proof bar, the journey book, work, a short about card, testimonials, then contact. */
export default function Home() {
  return (
    <>
      <Nav intro />
      <main id="main" className="relative">
        <Hero />
        {/* Ink ground of the hero eases into rice paper */}
        <div className="h-8 bg-gradient-to-b from-ink to-paper md:h-10" aria-hidden="true" />
        <ProofBar />
        <JourneySection />
        <WorkSection />
        <AboutSection />
        <TestimonialsSection />
        <ContactSection />
        <LanternThread />
      </main>
    </>
  );
}
