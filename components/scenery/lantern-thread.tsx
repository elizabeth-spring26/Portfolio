"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";

/**
 * Full circle: a thin lantern-orange thread from the lantern on the city's
 * water back up the page to Reconnecting Through Voice. It runs down the right margin
 * and draws itself in as you scroll. Measured from two anchors:
 * [data-thread-start] and [data-thread-end]. Hidden on phones, where the
 * margin is too narrow.
 */
export function LanternThread() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [geo, setGeo] = useState<{
    w: number;
    h: number;
    d: string;
    end: { x: number; y: number };
  } | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host) return;
    const measure = () => {
      const a = host.querySelector("[data-thread-start]");
      const b = host.querySelector("[data-thread-end]");
      if (!a || !b || window.innerWidth < 768) return setGeo(null);
      const box = host.getBoundingClientRect();
      const ra = a.getBoundingClientRect();
      const rb = b.getBoundingClientRect();
      const s = { x: ra.left - box.left, y: ra.top - box.top };
      const e = { x: rb.left - box.left, y: rb.top - box.top };
      const w = box.width;
      // Out to the right margin, down the page, then sweep in to the lantern.
      const m = Math.min(w - 20, Math.max(s.x + 60, w - 40));
      const d = [
        `M${s.x} ${s.y}`,
        `C${s.x + 60} ${s.y - 30} ${m} ${s.y - 40} ${m} ${s.y + 60}`,
        `L${m} ${e.y - 320}`,
        `C${m} ${e.y - 120} ${e.x + 120} ${e.y - 140} ${e.x} ${e.y}`,
      ].join(" ");
      setGeo({ w, h: box.height, d, end: e });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
      {geo && (
        <svg width={geo.w} height={geo.h} className="absolute left-0 top-0 overflow-visible">
          <path d={geo.d} stroke="rgb(var(--lantern) / 0.25)" strokeWidth="1.2" strokeDasharray="2 7" fill="none" strokeLinecap="round" />
          <motion.path
            d={geo.d}
            stroke="rgb(var(--lantern))"
            strokeWidth="1.4"
            fill="none"
            strokeLinecap="round"
            style={{ pathLength: reduce ? 1 : scrollYProgress, opacity: 0.85 }}
          />
          <circle cx={geo.end.x} cy={geo.end.y} r="4" fill="rgb(var(--lantern))" />
        </svg>
      )}
    </div>
  );
}
