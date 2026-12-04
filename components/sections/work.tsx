import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/ui/editorial";
import { Scene } from "@/components/scenery/scene";
import { crossingLayers, newEnglandLayers, vietnamLayers } from "@/components/scenery/scenes";
import { ProjectMap } from "@/components/sections/project-map";

/** Soft top and bottom edges, so one painting melts into the next. */
const fade = (top: number, bottom: number): CSSProperties => {
  const m = `linear-gradient(to bottom, transparent 0%, #000 ${top}%, #000 ${100 - bottom}%, transparent 100%)`;
  return { WebkitMaskImage: m, maskImage: m };
};

/** Place names down the margin: where each part of the journey is. */
function Place({ at, children }: { at: string; children: string }) {
  return (
    <p
      className="label absolute left-6 hidden items-center gap-3 text-ink/55 md:left-10 md:flex lg:left-16"
      style={{ top: at }}
    >
      <span className="h-px w-6 bg-ink/30" />
      {children}
    </p>
  );
}

/**
 * Selected work, painted over the journey: Vietnam at the top, the crossing
 * in the middle, Connecticut and Babson at the bottom. The contact section's
 * city picks up where this ends. The paintings sit behind the map, so the
 * journey adds no extra scrolling.
 */
export function WorkSection() {
  return (
    <section id="work" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-[44%] opacity-70" style={fade(14, 30)}>
          <Scene layers={vietnamLayers()} range={30} />
        </div>
        <div className="absolute inset-x-0 top-[30%] h-[38%] opacity-60" style={fade(30, 30)}>
          <Scene layers={crossingLayers()} range={30} />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[44%] opacity-70" style={fade(30, 18)}>
          <Scene layers={newEnglandLayers("campus")} range={30} />
        </div>
        <Place at="9%">Vietnam</Place>
        <Place at="44%">The crossing</Place>
        <Place at="76%">Connecticut · Babson</Place>
      </div>

      <div className="shell relative z-10 pb-24 pt-10 md:pb-32 md:pt-14">
        <SectionHeading index="01" label="Work" title="Selected work" italic="work" />
        <ProjectMap />
      </div>
    </section>
  );
}
