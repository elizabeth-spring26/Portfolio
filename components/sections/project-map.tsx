"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects, hasCaseStudy, type Project } from "@/content/projects";
import { media, type Media } from "@/content/media";
import { CashCard } from "@/components/ui/cash-card";
import { IntakeCard } from "@/components/ui/intake-card";
import { Placeholder } from "@/components/ui/placeholder";
import { VideoTile } from "@/components/ui/video-tile";
import { Lantern, type MotifName } from "@/components/scenery/motifs";
import { FlatScene, vietnamLayers } from "@/components/scenery/scenes";
import { cn } from "@/lib/utils";

/**
 * Each block is cropped to suit its picture and placed by hand on a 12-column
 * map (lg and up), so the path wanders instead of marching in a grid.
 * Unlisted projects fall back to a plain 4:3 block.
 */
const LAYOUT: Record<string, { place: string; aspect: string }> = {
  "reconnecting-through-voice": { place: "lg:col-span-6 lg:col-start-1", aspect: "aspect-[4/3]" },
  "law-firm-intake": { place: "lg:col-span-4 lg:col-start-8 lg:mt-14", aspect: "aspect-[5/4]" },
  "daily-cash-agent": { place: "lg:col-span-4 lg:col-start-2 lg:mt-0", aspect: "aspect-[4/5]" },
  "babson-ai-hackathon": { place: "lg:col-span-5 lg:col-start-7 lg:mt-10", aspect: "aspect-[3/2]" },
  "small-business-ai-bootcamp": { place: "lg:col-span-5 lg:col-start-1 lg:-mt-4", aspect: "aspect-[3/2]" },
  "squishy-shop": { place: "lg:col-span-3 lg:col-start-8 lg:mt-4", aspect: "aspect-[9/16] max-w-[320px] sm:max-w-none" },
  "newsletter-research-agent": { place: "lg:col-span-4 lg:col-start-2", aspect: "aspect-[4/3]" },
  "expense-tracking-api": { place: "lg:col-span-4 lg:col-start-8 lg:mt-10", aspect: "aspect-[4/3]" },
};
const FALLBACK = { place: "lg:col-span-4", aspect: "aspect-[4/3]" };

/** Motif for blocks still waiting on a picture. */
const PLACEHOLDER_MOTIF: Record<string, MotifName> = {
  "small-business-ai-bootcamp": "rice",
};

function Visual({ project }: { project: Project }) {
  const m = media[project.media] as Media | null;
  const frame = "absolute inset-0 h-full w-full";

  if (project.featured) {
    // Reconnecting Through Voice: the logos on a card, set in the village it comes home to.
    return (
      <>
        <FlatScene layers={vietnamLayers()} className={frame} />
        <div className="absolute inset-0 flex items-center justify-center p-[8%]">
          {m && (
            <div className="relative w-full max-w-[420px] rounded-[4px] bg-white/95 px-[6%] py-[5%] shadow-[0_18px_40px_-20px_rgba(26,28,26,0.5)]">
              <div className="relative" style={{ aspectRatio: `${m.width} / ${m.height}` }}>
                <Image src={m.src} alt={m.alt} fill sizes="420px" className="object-contain" />
              </div>
            </div>
          )}
        </div>
      </>
    );
  }
  if (project.visual === "cash-card")
    return (
      <div className={frame}>
        <CashCard className="h-full w-full border-0" />
      </div>
    );
  if (project.visual === "intake-card")
    return (
      <div className={frame}>
        <IntakeCard className="h-full w-full" />
      </div>
    );
  if (m?.video)
    // The block takes the clip's own tall shape, so the whole frame fills it.
    return <VideoTile src={m.video} poster={m.src} label={m.alt} position={m.position} className={cn(frame, "object-cover")} />;
  if (m)
    return (
      <Image
        src={m.src}
        alt={m.alt}
        fill
        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
        className={m.fit === "contain" ? "object-contain p-6" : "object-cover"}
        style={{ objectPosition: m.position ?? "50% 50%" }}
      />
    );
  return <Placeholder motif={PLACEHOLDER_MOTIF[project.slug] ?? "lantern"} className={frame} />;
}

function Block({ project, index }: { project: Project; index: number }) {
  const linked = hasCaseStudy(project);
  const { title, role, stat, mapTags, featured } = project;
  const layout = LAYOUT[project.slug] ?? FALLBACK;

  return (
    <article className={cn("group relative", layout.place)}>
      <div
        data-stop
        className={cn(
          "relative overflow-hidden bg-mist shadow-[0_22px_45px_-28px_rgba(26,28,26,0.55)] transition-transform duration-500 ease-out group-hover:-translate-y-1",
          layout.aspect
        )}
      >
        <Visual project={project} />
        {featured && (
          <span data-thread-start className="absolute right-0 top-0 h-px w-px" aria-hidden="true" />
        )}
      </div>

      <div className="mt-3 flex items-start gap-3 rounded-[4px] bg-paper/85 p-3">
        {/* Stop marker: a lantern that glows on hover/focus */}
        <span className="relative mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-stroke bg-paper">
          <Lantern className="h-6 w-auto" />
          <span className="sr-only">Stop {index + 1}</span>
        </span>
        <div className="min-w-0">
          <h3 className="font-heading text-xl font-normal leading-snug tracking-[0.02em]">
            {linked ? (
              <Link
                href={`/work/${project.slug}`}
                className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-lantern"
              >
                {title}
              </Link>
            ) : (
              title
            )}
            {role && (
              <span className="text-muted">
                <span className="mx-2 text-ink/30" aria-hidden="true">
                  |
                </span>
                <span className="sr-only">, </span>
                {role}
              </span>
            )}
          </h3>
          <p className="mt-1.5 text-sm text-ink/80">{stat}</p>
          <p className="label mt-2.5 text-cobalt">{mapTags.join(" · ")}</p>
        </div>
      </div>
    </article>
  );
}

type Pt = { x: number; y: number };

/**
 * Dotted paths between neighbouring stops, joined at the nearest corners of
 * their pictures, with hollow markers on every corner. Measured from the
 * layout, so it follows the grid at every width (one column on phones).
 */
function Connectors({ container }: { container: React.RefObject<HTMLDivElement> }) {
  const [state, setState] = useState<{ w: number; h: number; corners: Pt[][] }>({ w: 0, h: 0, corners: [] });

  useEffect(() => {
    const el = container.current;
    if (!el) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      const corners = Array.from(el.querySelectorAll<HTMLElement>("[data-stop]")).map((n) => {
        const r = n.getBoundingClientRect();
        const l = r.left - box.left;
        const t = r.top - box.top;
        return [
          { x: l, y: t },
          { x: l + r.width, y: t },
          { x: l, y: t + r.height },
          { x: l + r.width, y: t + r.height },
        ];
      });
      setState({ w: box.width, h: box.height, corners });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [container]);

  const paths: string[] = [];
  for (let i = 0; i < state.corners.length - 1; i++) {
    let best: [Pt, Pt] | null = null;
    let dist = Infinity;
    for (const a of state.corners[i])
      for (const b of state.corners[i + 1]) {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < dist) {
          dist = d;
          best = [a, b];
        }
      }
    if (!best || dist < 4) continue;
    const [a, b] = best;
    // A gentle bow, like a path drawn by hand.
    const mx = (a.x + b.x) / 2 + (b.y - a.y) * 0.12;
    const my = (a.y + b.y) / 2 - (b.x - a.x) * 0.12;
    paths.push(`M${a.x} ${a.y} Q${mx} ${my} ${b.x} ${b.y}`);
  }

  if (!state.w) return null;
  return (
    <svg
      className="pointer-events-none absolute inset-0 overflow-visible"
      width={state.w}
      height={state.h}
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="rgb(var(--ink) / 0.35)" strokeWidth="1.2" strokeDasharray="1.5 6" strokeLinecap="round" fill="none">
        {paths.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g fill="rgb(var(--paper))" stroke="rgb(var(--ink) / 0.4)" strokeWidth="1">
        {state.corners.flat().map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="3.5" />
        ))}
      </g>
    </svg>
  );
}

export function ProjectMap() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className="relative">
      <div className="relative grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-10">
        {projects.map((p, i) => (
          <Block key={p.slug} project={p} index={i} />
        ))}
      </div>
      <Connectors container={ref} />
    </div>
  );
}
