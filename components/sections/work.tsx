import { SectionHeading } from "@/components/ui/editorial";
import { ProjectMap } from "@/components/sections/project-map";

/**
 * Selected work on plain rice paper. The journey section above tells the
 * Vietnam → Babson → city story, so the projects read cleanly here.
 */
export function WorkSection() {
  return (
    <section id="work" className="relative">
      <div className="shell relative z-10 pb-24 pt-10 md:pb-32 md:pt-14">
        <SectionHeading index="02" label="Work" title="Selected work" italic="work" />
        <ProjectMap />
      </div>
    </section>
  );
}
