import { SectionHeading } from "@/components/ui/editorial";
import { ProjectMap } from "@/components/sections/project-map";

/**
 * Selected work. Each project is a stop on the map: image + name | role +
 * one line + tags, joined by dotted paths.
 */
export function WorkSection() {
  return (
    <section id="work" className="relative">
      <div className="shell pb-10 pt-10 md:pb-14 md:pt-14">
        <SectionHeading index="01" label="Work" title="Selected work" italic="work" />
        <ProjectMap />
      </div>
    </section>
  );
}
