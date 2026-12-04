"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import type { Layer } from "./scenes";
import { cn } from "@/lib/utils";

/** Parallax is for wider screens; phones get the still painting. */
function useWide() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const set = () => setWide(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  return wide;
}

function ParallaxLayer({ progress, depth, range, children }: { progress: MotionValue<number>; depth: number; range: number; children: React.ReactNode }) {
  // Far layers lag behind the scroll; near ones move almost with the page.
  const lag = range * (1 - depth);
  const y = useTransform(progress, [0, 1], [-lag, lag]);
  return (
    <motion.div className="absolute inset-0 will-change-transform" style={{ y }}>
      {children}
    </motion.div>
  );
}

/**
 * A painted scene with gentle parallax between its layers. Static under
 * prefers-reduced-motion and below 768px.
 */
export function Scene({ layers, className, range = 60 }: { layers: Layer[]; className?: string; range?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const wide = useWide();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const still = reduce || !wide;

  return (
    <div ref={ref} className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      {layers.map((l, i) =>
        still || l.depth === 0 ? (
          <div key={i} className="absolute inset-0">
            {l.node}
          </div>
        ) : (
          <ParallaxLayer key={i} progress={scrollYProgress} depth={l.depth} range={range}>
            {/* Overscan so moving layers never show an edge. */}
            <div className="absolute inset-x-0 -bottom-[60px] -top-[60px]">{l.node}</div>
          </ParallaxLayer>
        )
      )}
    </div>
  );
}
