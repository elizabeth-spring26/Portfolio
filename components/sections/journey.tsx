"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Her story as a small picture book, told in her words. Each spread is two
 * pages; a page is a painting with a caption, or a page of story text.
 * Paintings generated with Higgsfield in one watercolor series
 * (public/journey). Arrow buttons, the dots, a click on either page, the arrow
 * keys and a swipe all change the page. Pages change in place: no flip
 * animation and no autoplay (she removed both, Dec 2026).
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

export function JourneySection() {
  const [at, setAt] = useState(0);
  // Announce pages only once the reader has changed one.
  const [touched, setTouched] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = (to: number) => {
    if (to === at || to < 0 || to > LAST) return;
    setTouched(true);
    setAt(to);
  };

  return (
    <section id="journey" aria-label="My story, as a book" className="relative pb-2 pt-6 md:pb-4 md:pt-8">
      <div className="shell">
        <div
          className="relative mx-auto w-full max-w-[560px]"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(at + 1);
            if (e.key === "ArrowLeft") go(at - 1);
          }}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 40) go(at + (dx < 0 ? 1 : -1));
          }}
        >
          {/* Page edges stacked under the book */}
          <div className="absolute inset-x-1 -bottom-1.5 top-1.5 rounded-[4px] bg-mist shadow-[0_26px_50px_-28px_rgba(26,28,26,0.6)]" aria-hidden="true" />
          <div className="absolute inset-x-0.5 -bottom-0.5 top-0.5 rounded-[4px] bg-[#ebe4d4]" aria-hidden="true" />

          <div className="relative grid aspect-[2/1.35] grid-cols-2 rounded-[4px] sm:aspect-[2/1.1]">
            <button
              type="button"
              onClick={() => go(at - 1)}
              disabled={at === 0}
              aria-label="Previous page"
              className="relative overflow-hidden rounded-l-[4px] text-left disabled:cursor-default"
            >
              <PageView page={spreads[at].left} side="left" />
            </button>
            <button
              type="button"
              onClick={() => go(at + 1)}
              disabled={at === LAST}
              aria-label="Next page"
              className="relative overflow-hidden rounded-r-[4px] text-left disabled:cursor-default"
            >
              <PageView page={spreads[at].right} side="right" />
            </button>

            {/* The spine */}
            <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-ink/20" aria-hidden="true" />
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
            onClick={() => go(at - 1)}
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
                onClick={() => go(k)}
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
            onClick={() => go(at + 1)}
            disabled={at === LAST}
            className="label rounded-full border border-ink/25 px-4 py-2 transition-colors duration-300 hover:border-ink disabled:opacity-30 disabled:hover:border-ink/25"
          >
            Next →
          </button>
        </div>
        <p className="sr-only" aria-live={touched ? "polite" : "off"}>
          Page {at + 1} of {spreads.length}:{" "}
          {[spreads[at].left, spreads[at].right]
            .map((p) => (p.kind === "story" ? [p.text, p.aside, p.question].filter(Boolean).join(" ") : p.caption ?? ""))
            .join(" ")}
        </p>
      </div>
    </section>
  );
}
