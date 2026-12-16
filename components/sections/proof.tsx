"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Stat = {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  sources: { label: string; href: string }[];
};

/**
 * Real, sourced numbers only. Every stat renders at the same size and weight;
 * sources sit below the label as quiet metadata. Shown small on a black band at
 * the bottom of the hero (she asked, Dec 2026), counting up on view.
 */
const stats: Stat[] = [
  {
    value: 3500,
    suffix: "+",
    label: "Attendees led",
    sources: [],
  },
  {
    value: 2,
    suffix: "M+",
    label: "TikTok views on content I made",
    sources: [{ label: "TikTok", href: "https://www.tiktok.com/@studywith.liz" }],
  },
  {
    value: 100,
    prefix: "$",
    suffix: "K",
    label: "Solutions supported at AI Technology Partners",
    sources: [{ label: "aitp.ai", href: "https://www.aitp.ai/" }],
  },
  {
    value: 3000,
    suffix: "+",
    label: "Student users reached",
    sources: [
      { label: "ProDream", href: "https://www.prodream.cn/en" },
      { label: "TikTok", href: "https://www.tiktok.com/@prodream.ai" },
    ],
  },
];

function format(n: number, prefix = "", suffix = "") {
  const r = Math.round(n);
  return `${prefix}${r >= 1000 ? r.toLocaleString("en-US") : r}${suffix}`;
}

function Count({ stat, start }: { stat: Stat; start: boolean }) {
  const reduce = useReducedMotion();
  // Server HTML carries the real number; the tween only runs client-side.
  const [n, setN] = useState(stat.value);
  const ran = useRef(false);

  // Zero it while still off screen, so the count-up never visibly resets.
  useEffect(() => {
    if (!start && !reduce) setN(0);
    // Mount only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!start || ran.current || reduce) return;
    ran.current = true;
    const controls = animate(0, stat.value, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: setN,
    });
    return () => controls.stop();
  }, [start, reduce, stat.value]);

  return <>{format(n, stat.prefix, stat.suffix)}</>;
}

/** The numbers, small, on a black band under the hero; they count up when it scrolls into view. */
export function HeroStats() {
  const ref = useRef<HTMLDListElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });

  return (
    <section aria-label="Proof" className="bg-ink text-paper">
      <dl
        ref={ref}
        className="grid grid-cols-2 gap-x-6 gap-y-6 px-6 pb-8 pt-2 sm:px-10 md:grid-cols-4 md:pb-10"
      >
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col border-t border-paper/15 pt-4">
            <dt className="order-2 mt-1.5 font-mono text-[10px] uppercase leading-snug tracking-[0.14em] text-paper/60">
              {s.label}
            </dt>
            <dd className="tnum order-1 font-heading text-2xl font-light leading-none tracking-[0.04em] text-paper md:text-3xl">
              <Count stat={s} start={inView} />
            </dd>
            {s.sources.length > 0 && (
              <dd className="order-3 mt-1.5 flex flex-wrap gap-x-2.5">
                {s.sources.map((src) => (
                  <a
                    key={src.href}
                    href={src.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 font-mono text-[9px] text-paper/45 transition-colors duration-300 hover:text-paper"
                  >
                    {src.label}
                    <ArrowUpRight className="h-2 w-2" aria-hidden="true" />
                  </a>
                ))}
              </dd>
            )}
          </div>
        ))}
      </dl>
    </section>
  );
}
