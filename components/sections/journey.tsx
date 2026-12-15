"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Her story as a small picture book, told in her words. Each spread is two
 * pages; a page is a painting with a caption, or a page of story text.
 * Turning a page flips a leaf around the spine. Paintings generated with
 * Higgsfield in one watercolor series (public/journey). Arrow buttons, the
 * dots, a click on either page, the arrow keys and a swipe all turn pages;
 * reduced motion turns them instantly. While it is on screen the book also
 * turns its own pages, like a short animation; it pauses while hovered or
 * focused and stops for good once the reader turns a page themselves.
 * Reduced motion turns autoplay off.
 */
type Page =
  | { kind: "picture"; src: string; alt: string; caption?: string }
  | { kind: "story"; chapter: string; lead?: string; text: string; aside?: string; question?: string; reveal?: boolean };

const spreads: { label: string; left: Page; right: Page }[] = [
  {
    label: "Vietnam",
    left: {
      kind: "picture",
      src: "/journey/vietnam.webp",
      alt: "Watercolor of rice paddies and a village below misty mountains in Vietnam",
    },
    // Not shown outright: the line appears on hover, focus or a first tap.
    right: {
      kind: "story",
      chapter: "Vietnam",
      lead: "I'm Vietnamese-American.",
      text: "My parents came from Vietnam post-war.",
      reveal: true,
    },
  },
  {
    label: "Connecticut and Babson",
    left: {
      kind: "picture",
      src: "/journey/connecticut.webp",
      alt: "Watercolor of white clapboard houses and sailboats on the Connecticut shore",
      caption: "They settled in Connecticut, where I grew up.",
    },
    right: {
      kind: "picture",
      src: "/journey/babson.webp",
      alt: "Watercolor of a red-brick New England campus with a white steeple in autumn",
      caption:
        "I always wanted to be around more people building, which is why I came to Babson, the #1 school for entrepreneurship.",
    },
  },
  {
    label: "Building",
    left: {
      kind: "picture",
      src: "/journey/building.webp",
      alt: "Watercolor of a desk with a glowing laptop and a paper lantern by a window over campus",
    },
    right: {
      kind: "story",
      chapter: "Today",
      text: "Now I'm building.",
      aside: "AI workflows for two paying clients, and partnerships at The Generator, Babson's AI lab.",
    },
  },
  {
    label: "The city",
    left: {
      kind: "picture",
      src: "/journey/city.webp",
      alt: "Watercolor of a city skyline across the water at dusk, a lantern floating in front",
    },
    right: { kind: "story", chapter: "The city", text: "Next, I want to be in the city.", question: "Which one?" },
  },
];
const LAST = spreads.length - 1;

type PicturePage = Extract<Page, { kind: "picture" }>;

/**
 * A wide painting cropped into a tall page renders far wider than the page,
 * so ask for an image that wide to keep it sharp. The same props are used to
 * preload every painting, so a page turn never waits on (or flashes) an image.
 */
function Painting({ page, eager = false }: { page: PicturePage; eager?: boolean }) {
  return (
    <Image
      src={page.src}
      alt={eager ? "" : page.alt}
      fill
      quality={90}
      loading={eager ? "eager" : undefined}
      sizes={page.caption ? "(min-width: 640px) 480px, 60vw" : "(min-width: 640px) 560px, 70vw"}
      className="object-cover"
    />
  );
}

const pictures = spreads
  .flatMap((s) => [s.left, s.right])
  .filter((p): p is PicturePage => p.kind === "picture");

function PageView({ page, side, revealed = true }: { page: Page; side: "left" | "right"; revealed?: boolean }) {
  const hidden = page.kind === "story" && page.reveal && !revealed;
  return (
    <div className="absolute inset-0 flex flex-col bg-paper">
      {/* Shade toward the spine */}
      <div
        className={cn(
          "pointer-events-none absolute inset-y-0 z-10 w-8 from-ink/15 to-transparent",
          side === "left" ? "right-0 bg-gradient-to-l" : "left-0 bg-gradient-to-r"
        )}
      />
      {page.kind === "picture" ? (
        <div className="flex h-full flex-col p-2.5 sm:p-3.5">
          <div className="relative min-h-0 flex-1 overflow-hidden rounded-[2px]">
            <Painting key={page.src} page={page} />
          </div>
          {page.caption && (
            <p className="px-1 pb-0.5 pt-2.5 font-heading text-[13px] leading-snug text-ink/85 sm:pt-3 sm:text-base">
              {page.caption}
            </p>
          )}
        </div>
      ) : (
        <div className="flex h-full flex-col justify-center px-5 py-4 sm:px-9">
          <p className="label text-ink/50">{page.chapter}</p>
          {page.lead && <p className="mt-2 font-heading text-lg leading-snug sm:mt-3 sm:text-[1.7rem]">{page.lead}</p>}
          <p
            className={cn(
              "mt-2 font-heading leading-snug transition-opacity duration-500 sm:mt-3",
              page.lead ? "text-[15px] text-ink/80 sm:text-xl" : "text-lg sm:text-[1.7rem]",
              hidden && "opacity-0"
            )}
          >
            {page.text}
          </p>
          {page.reveal && (
            <p
              className={cn("label mt-3 text-ink/40 transition-opacity duration-300", !hidden && "opacity-0")}
              aria-hidden="true"
            >
              <span className="[@media(hover:none)]:hidden">Hover to read</span>
              <span className="hidden [@media(hover:none)]:inline">Tap to read</span>
            </p>
          )}
          {page.aside && <p className="mt-2 text-xs leading-relaxed text-ink/75 sm:mt-3 sm:text-sm">{page.aside}</p>}
          {page.question && (
            <p className="mt-3 font-heading text-lg italic leading-snug text-cobalt sm:mt-4 sm:text-[1.7rem]">{page.question}</p>
          )}
        </div>
      )}
    </div>
  );
}

type Turn = { dir: 1 | -1; to: number };

export function JourneySection() {
  const reduce = useReducedMotion();
  const [at, setAt] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);
  const [revealed, setRevealed] = useState(false);
  const touchX = useRef<number | null>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [auto, setAuto] = useState(true);

  // Autoplay only while the book is on screen.
  useEffect(() => {
    const el = bookRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Turn a page every few seconds; hold the last spread longer, then start over.
  useEffect(() => {
    if (!auto || reduce || !inView || paused || turn) return;
    const id = window.setTimeout(() => go(at === LAST ? 0 : at + 1), at === LAST ? 6000 : 4200);
    return () => window.clearTimeout(id);
  });

  /** A page turn the reader asked for ends autoplay. */
  const userGo = (to: number) => {
    setAuto(false);
    go(to);
  };

  const go = (to: number) => {
    if (turn || to === at || to < 0 || to > LAST) return;
    if (reduce) return setAt(to);
    setTurn({ dir: to > at ? 1 : -1, to });
  };
  const finish = () => {
    if (!turn) return;
    setAt(turn.to);
    setTurn(null);
  };

  // What lies under the turning leaf on each side.
  const under = {
    left: spreads[turn?.dir === -1 ? turn.to : at].left,
    right: spreads[turn?.dir === 1 ? turn.to : at].right,
  };
  const face = "absolute inset-0 overflow-hidden [backface-visibility:hidden]";

  return (
    <section id="journey" aria-label="My story, as a book" className="relative py-2 md:py-4">
      <div className="shell">
        <div
          ref={bookRef}
          className="relative mx-auto w-full max-w-[560px] [perspective:2200px]"
          onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") userGo(at + 1);
            if (e.key === "ArrowLeft") userGo(at - 1);
          }}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 40) userGo(at + (dx < 0 ? 1 : -1));
          }}
        >
          {/* Page edges stacked under the book */}
          <div className="absolute inset-x-1 -bottom-1.5 top-1.5 rounded-[4px] bg-mist shadow-[0_26px_50px_-28px_rgba(26,28,26,0.6)]" aria-hidden="true" />
          <div className="absolute inset-x-0.5 -bottom-0.5 top-0.5 rounded-[4px] bg-[#ebe4d4]" aria-hidden="true" />

          <div className="relative grid aspect-[2/1.35] grid-cols-2 rounded-[4px] sm:aspect-[2/1.1]">
            <button
              type="button"
              onClick={() => userGo(at - 1)}
              disabled={at === 0}
              aria-label="Previous page"
              className="relative overflow-hidden rounded-l-[4px] text-left disabled:cursor-default"
            >
              <PageView page={under.left} side="left" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (spreads[at].right.kind === "story" && spreads[at].right.reveal && !revealed) {
                  setAuto(false);
                  return setRevealed(true);
                }
                userGo(at + 1);
              }}
              onPointerEnter={(e) => e.pointerType === "mouse" && setRevealed(true)}
              disabled={at === LAST}
              aria-label="Next page"
              className="relative overflow-hidden rounded-r-[4px] text-left disabled:cursor-default"
            >
              <PageView page={under.right} side="right" revealed={revealed} />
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
                  {turn.dir === 1 ? (
                    <PageView page={spreads[at].right} side="right" revealed={revealed} />
                  ) : (
                    <PageView page={spreads[at].left} side="left" />
                  )}
                </div>
                <div className={cn(face, "[transform:rotateY(180deg)]", turn.dir === 1 ? "rounded-l-[4px]" : "rounded-r-[4px]")}>
                  {turn.dir === 1 ? (
                    <PageView page={spreads[turn.to].left} side="left" />
                  ) : (
                    <PageView page={spreads[turn.to].right} side="right" />
                  )}
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Preload every painting at the size the pages use */}
        <div className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0" aria-hidden="true">
          {pictures.map((p) => (
            <div key={p.src} className="relative h-px w-px">
              <Painting page={p} eager />
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="mx-auto mt-4 flex max-w-[560px] items-center justify-between">
          <button
            type="button"
            onClick={() => userGo(at - 1)}
            disabled={at === 0}
            className="label rounded-full border border-ink/25 px-4 py-2 transition-colors duration-300 hover:border-ink disabled:opacity-30 disabled:hover:border-ink/25"
          >
            ← Prev
          </button>
          <div className="flex gap-2">
            {spreads.map((s, k) => (
              <button
                key={s.label}
                type="button"
                onClick={() => userGo(k)}
                aria-label={`Page ${k + 1}: ${s.label}`}
                aria-current={k === at ? "step" : undefined}
                className="flex h-6 w-6 items-center justify-center"
              >
                <span
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    k === at ? (k === LAST ? "w-6 bg-lantern" : "w-6 bg-ink") : "w-2 bg-ink/25 hover:bg-ink/50"
                  )}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => userGo(at + 1)}
            disabled={at === LAST}
            className="label rounded-full border border-ink/25 px-4 py-2 transition-colors duration-300 hover:border-ink disabled:opacity-30 disabled:hover:border-ink/25"
          >
            Next →
          </button>
        </div>
        <p className="sr-only" aria-live={auto ? "off" : "polite"}>
          Page {at + 1} of {spreads.length}:{" "}
          {[spreads[at].left, spreads[at].right]
            .map((p) => (p.kind === "story" ? [p.lead, p.text, p.aside, p.question].filter(Boolean).join(" ") : p.caption ?? ""))
            .join(" ")}
        </p>
      </div>
    </section>
  );
}
