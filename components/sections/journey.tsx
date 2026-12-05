"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Emph, Eyebrow } from "@/components/ui/editorial";
import { cn } from "@/lib/utils";

/**
 * The journey as a small book: each spread is a painting on the left page and
 * its chapter on the right. Turning a page flips a leaf around the spine.
 * Paintings generated with Higgsfield in one watercolor series
 * (public/journey). Arrow buttons, the dots, a click on either page, the
 * arrow keys and a swipe all turn pages; reduced motion turns them instantly.
 */
const chapters = [
  {
    place: "Vietnam",
    line: "Where my parents grew up.",
    src: "/journey/vietnam.webp",
    alt: "Watercolor of rice paddies and a village below misty mountains in Vietnam",
  },
  {
    place: "Connecticut → Babson",
    line: "Grew up in Connecticut. Now at Babson: Business, Applied AI.",
    src: "/journey/babson.webp",
    alt: "Watercolor of a red-brick New England campus with a white steeple in autumn",
  },
  {
    place: "Building with AI",
    line: "AI workflows for two paying clients. Partnerships at The Generator.",
    src: "/journey/building.webp",
    alt: "Watercolor of a desk with a glowing laptop and a paper lantern by a window over campus",
  },
  {
    place: "The city",
    line: "Where I'm headed next.",
    src: "/journey/city.webp",
    alt: "Watercolor of a city skyline across the water at dusk, a lantern floating in front",
  },
];
const LAST = chapters.length - 1;
const pad = (n: number) => String(n + 1).padStart(2, "0");

/** Left page: the painting, set like a plate with a paper margin. */
function PicturePage({ i }: { i: number }) {
  const c = chapters[i];
  return (
    <div className="absolute inset-0 bg-paper p-2.5 sm:p-3.5">
      {/* Shade toward the spine */}
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-ink/15 to-transparent" />
      <div className="relative h-full w-full overflow-hidden rounded-[2px]">
        <Image src={c.src} alt={c.alt} fill sizes="(min-width: 1024px) 360px, 50vw" className="object-cover" />
      </div>
    </div>
  );
}

/** Right page: the chapter. */
function TextPage({ i }: { i: number }) {
  const c = chapters[i];
  return (
    <div className="absolute inset-0 flex flex-col bg-paper p-4 sm:p-7">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-ink/15 to-transparent" />
      <p className="label text-ink/55">
        Chapter {pad(i)} <span className="text-ink/30">/ {pad(LAST)}</span>
      </p>
      <h3 className="mt-2 font-heading text-lg font-normal leading-snug tracking-[0.02em] sm:mt-3 sm:text-2xl">
        {c.place}
      </h3>
      <p className="mt-1.5 text-xs leading-relaxed text-ink/80 sm:mt-2 sm:text-sm">{c.line}</p>
      {/* The route so far */}
      <div className="mt-auto flex items-center gap-1.5" aria-hidden="true">
        {chapters.map((_, k) => (
          <span key={k} className="flex flex-1 items-center gap-1.5 last:flex-none">
            <span
              className={cn(
                "h-1.5 w-1.5 shrink-0 rounded-full",
                k === i ? (k === LAST ? "bg-lantern" : "bg-ink") : k < i ? "bg-ink/40" : "border border-ink/30"
              )}
            />
            {k < LAST && <span className="h-px flex-1 border-t border-dashed border-ink/25" />}
          </span>
        ))}
      </div>
    </div>
  );
}

type Turn = { dir: 1 | -1; to: number };

export function JourneySection() {
  const reduce = useReducedMotion();
  const [page, setPage] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);
  const touchX = useRef<number | null>(null);

  const go = (to: number) => {
    if (turn || to === page || to < 0 || to > LAST) return;
    if (reduce) return setPage(to);
    setTurn({ dir: to > page ? 1 : -1, to });
  };
  const finish = () => {
    if (!turn) return;
    setPage(turn.to);
    setTurn(null);
  };

  // What lies under the turning leaf on each side.
  const left = turn?.dir === -1 ? turn.to : page;
  const right = turn?.dir === 1 ? turn.to : page;
  const face = "absolute inset-0 overflow-hidden [backface-visibility:hidden]";

  return (
    <section id="journey" aria-labelledby="journey-title" className="relative py-10 md:py-12">
      <div className="shell grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Eyebrow index="01" label="Journey" />
          <h2 id="journey-title" className="mt-5 text-3xl uppercase leading-[1.08] tracking-[0.12em] md:text-4xl">
            <Emph text="The journey so far" word="journey" />
          </h2>
          <p className="mt-4 hidden text-sm text-muted lg:block">Turn the pages: Vietnam to Babson to the city.</p>
        </div>

        <div className="lg:col-span-8">
          <div
            className="relative mx-auto w-full max-w-[640px] [perspective:2200px]"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") go(page + 1);
              if (e.key === "ArrowLeft") go(page - 1);
            }}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              touchX.current = null;
              if (Math.abs(dx) > 40) go(page + (dx < 0 ? 1 : -1));
            }}
          >
            {/* Page edges stacked under the book */}
            <div className="absolute inset-x-1 -bottom-1.5 top-1.5 rounded-[4px] bg-mist shadow-[0_26px_50px_-28px_rgba(26,28,26,0.6)]" aria-hidden="true" />
            <div className="absolute inset-x-0.5 -bottom-0.5 top-0.5 rounded-[4px] bg-[#ebe4d4]" aria-hidden="true" />

            <div className="relative grid aspect-[2/1.3] grid-cols-2 overflow-visible rounded-[4px] sm:aspect-[2/1]">
              <button
                type="button"
                onClick={() => go(page - 1)}
                disabled={page === 0}
                aria-label="Previous chapter"
                className="relative overflow-hidden rounded-l-[4px] disabled:cursor-default"
              >
                <PicturePage i={left} />
              </button>
              <button
                type="button"
                onClick={() => go(page + 1)}
                disabled={page === LAST}
                aria-label="Next chapter"
                className="relative overflow-hidden rounded-r-[4px] text-left disabled:cursor-default"
              >
                <TextPage i={right} />
              </button>

              {/* The spine */}
              <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-ink/20" aria-hidden="true" />

              {/* The leaf being turned */}
              {turn && (
                <motion.div
                  className={cn(
                    "pointer-events-none absolute inset-y-0 w-1/2 [transform-style:preserve-3d]",
                    turn.dir === 1 ? "right-0 origin-left" : "left-0 origin-right"
                  )}
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: turn.dir === 1 ? -180 : 180 }}
                  transition={{ duration: 0.75, ease: [0.645, 0.045, 0.355, 1] }}
                  onAnimationComplete={finish}
                  aria-hidden="true"
                >
                  <div className={cn(face, turn.dir === 1 ? "rounded-r-[4px]" : "rounded-l-[4px]")}>
                    {turn.dir === 1 ? <TextPage i={page} /> : <PicturePage i={page} />}
                  </div>
                  <div
                    className={cn(face, "[transform:rotateY(180deg)]", turn.dir === 1 ? "rounded-l-[4px]" : "rounded-r-[4px]")}
                  >
                    {turn.dir === 1 ? <PicturePage i={turn.to} /> : <TextPage i={turn.to} />}
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="mx-auto mt-6 flex max-w-[640px] items-center justify-between">
            <button
              type="button"
              onClick={() => go(page - 1)}
              disabled={page === 0}
              className="label rounded-full border border-ink/25 px-4 py-2 transition-colors duration-300 hover:border-ink disabled:opacity-30 disabled:hover:border-ink/25"
            >
              ← Prev
            </button>
            <div className="flex gap-2">
              {chapters.map((c, k) => (
                <button
                  key={c.place}
                  type="button"
                  onClick={() => go(k)}
                  aria-label={`Chapter ${k + 1}: ${c.place}`}
                  aria-current={k === page ? "step" : undefined}
                  className="flex h-6 w-6 items-center justify-center"
                >
                  <span
                    className={cn(
                      "h-2 rounded-full transition-all duration-300",
                      k === page ? "w-6 bg-ink" : "w-2 bg-ink/25 hover:bg-ink/50"
                    )}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(page + 1)}
              disabled={page === LAST}
              className="label rounded-full border border-ink/25 px-4 py-2 transition-colors duration-300 hover:border-ink disabled:opacity-30 disabled:hover:border-ink/25"
            >
              Next →
            </button>
          </div>
          <p className="sr-only" aria-live="polite">
            Chapter {page + 1} of {chapters.length}: {chapters[page].place}. {chapters[page].line}
          </p>
        </div>
      </div>
    </section>
  );
}
