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
 * riffles fast through every page as it arrives, flips back to the start, then
 * keeps turning its own pages, like a short animation; it pauses while hovered or
 * focused and stops for good once the reader turns a page themselves.
 * Reduced motion turns autoplay off.
 */
type Page =
  | { kind: "picture"; src: string; alt: string; caption?: string }
  | { kind: "story"; chapter: string; text: string; aside?: string; question?: string };

const spreads: { label: string; left: Page; right: Page }[] = [
  {
    label: "Vietnam",
    left: {
      kind: "picture",
      src: "/journey/vietnam.webp",
      alt: "Watercolor of rice paddies and a village below misty mountains in Vietnam",
    },
    right: { kind: "story", chapter: "Vietnam", text: "I'm Vietnamese-American." },
  },
  {
    label: "Connecticut and Babson",
    left: {
      kind: "picture",
      src: "/journey/connecticut.webp",
      alt: "Watercolor of white clapboard houses and sailboats on the Connecticut shore",
      caption: "and from Connecticut.",
    },
    right: {
      kind: "picture",
      src: "/journey/babson.webp",
      alt: "Watercolor of a red-brick New England campus with a white steeple in autumn",
      caption:
        "I always wanted to be around more people building, which is why I came to Babson.",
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

function PageView({ page, side }: { page: Page; side: "left" | "right" }) {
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
            <p className="px-1 pb-0.5 pt-2 font-heading text-[10px] leading-snug text-ink/85 sm:pt-2.5 sm:text-xs">
              {page.caption}
            </p>
          )}
        </div>
      ) : (
        <div className="flex h-full flex-col justify-center px-5 py-4 sm:px-9">
          <p className="label text-[9px] text-ink/50">{page.chapter}</p>
          <p className="mt-1.5 font-heading text-xs leading-snug sm:mt-2 sm:text-base">{page.text}</p>
          {page.aside && <p className="mt-1.5 text-[10px] leading-relaxed text-ink/75 sm:mt-2 sm:text-xs">{page.aside}</p>}
          {page.question && (
            <p className="mt-2 font-heading text-xs italic leading-snug text-cobalt sm:mt-3 sm:text-base">{page.question}</p>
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
  const touchX = useRef<number | null>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [auto, setAuto] = useState(true);
  const [arrived, setArrived] = useState(false);
  const turned = useRef(false);
  // On arrival the book riffles through every page fast, then flips back to the start.
  const [riffle, setRiffle] = useState(true);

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
    if (!riffle || !auto || reduce || !arrived || !inView || turn) return;
    const id = window.setTimeout(() => {
      if (at < LAST) return go(at + 1);
      setRiffle(false);
      go(0);
    }, at === 0 ? 120 : 60);
    return () => window.clearTimeout(id);
  });

  useEffect(() => {
    if (riffle || !auto || reduce || !arrived || !inView || paused || turn) return;
    const wait = !turned.current ? 1600 : at === LAST ? 4000 : 2800;
    const id = window.setTimeout(() => {
      turned.current = true;
      go(at === LAST ? 0 : at + 1);
    }, wait);
    return () => window.clearTimeout(id);
  });

  /** A page turn the reader asked for ends autoplay. */
  const userGo = (to: number) => {
    setAuto(false);
    setRiffle(false);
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
    <section id="journey" aria-label="My story, as a book" className="relative pb-2 pt-6 md:pb-4 md:pt-8">
      <div className="shell">
        {/* The book rises off the table to face the screen, then starts turning its pages. */}
        <div className="[perspective:1400px]">
        <motion.div
          ref={bookRef}
          className="relative mx-auto w-full max-w-[560px] [perspective:2200px]"
          style={{ transformOrigin: "50% 100%" }}
          initial={{ rotateX: 62, scale: 0.72, y: 70 }}
          whileInView={{ rotateX: 0, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={() => setArrived(true)}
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
              onClick={() => userGo(at + 1)}
              disabled={at === LAST}
              aria-label="Next page"
              className="relative overflow-hidden rounded-r-[4px] text-left disabled:cursor-default"
            >
              <PageView page={under.right} side="right" />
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
                transition={{ duration: riffle ? 0.32 : 0.5, ease: [0.645, 0.045, 0.355, 1] }}
                onAnimationComplete={finish}
                aria-hidden="true"
              >
                <div className={cn(face, turn.dir === 1 ? "rounded-r-[4px]" : "rounded-l-[4px]")}>
                  {turn.dir === 1 ? (
                    <PageView page={spreads[at].right} side="right" />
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
        </motion.div>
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
            .map((p) => (p.kind === "story" ? [p.text, p.aside, p.question].filter(Boolean).join(" ") : p.caption ?? ""))
            .join(" ")}
        </p>
      </div>
    </section>
  );
}
