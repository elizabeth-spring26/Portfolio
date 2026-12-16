"use client";

import { useEffect, useRef } from "react";

/**
 * Moving the mouse leaves a short trail of soft lantern-orange drops that fade
 * like watercolor, and a thin ring eases after the pointer, growing over
 * anything clickable. Mouse and trackpad only (never touch), and off entirely
 * under reduced motion. The native cursor stays.
 */
export function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;

    const canvas = canvasRef.current!;
    const ring = ringRef.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    type Drop = { x: number; y: number; r: number; life: number };
    const drops: Drop[] = [];
    const mouse = { x: -100, y: -100, seen: false };
    const ringPos = { x: -100, y: -100, scale: 1, target: 1 };
    let last = { x: 0, y: 0 };
    let raf = 0;
    let idle = true;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!mouse.seen) {
        mouse.seen = true;
        last = { x: mouse.x, y: mouse.y };
        ringPos.x = mouse.x;
        ringPos.y = mouse.y;
        ring.style.opacity = "1";
      }
      // Lay drops along the path so fast moves still leave a smooth line.
      const dx = mouse.x - last.x;
      const dy = mouse.y - last.y;
      const dist = Math.hypot(dx, dy);
      const steps = Math.min(12, Math.floor(dist / 6));
      for (let i = 1; i <= steps; i++) {
        drops.push({
          x: last.x + (dx * i) / steps,
          y: last.y + (dy * i) / steps,
          r: 3 + Math.random() * 3,
          life: 1,
        });
      }
      if (steps) last = { x: mouse.x, y: mouse.y };
      const target = e.target as Element | null;
      ringPos.target = target?.closest("a, button, summary, [role='button']") ? 1.9 : 1;
      if (idle) {
        idle = false;
        raf = requestAnimationFrame(tick);
      }
    };
    const onLeave = () => {
      ring.style.opacity = "0";
      mouse.seen = false;
    };

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.life -= 0.028;
        if (d.life <= 0) {
          drops.splice(i, 1);
          continue;
        }
        const r = d.r * (1.6 - d.life * 0.6);
        const g = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, r);
        g.addColorStop(0, `rgba(217,119,43,${0.42 * d.life})`);
        g.addColorStop(1, "rgba(217,119,43,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ringPos.x += (mouse.x - ringPos.x) * 0.18;
      ringPos.y += (mouse.y - ringPos.y) * 0.18;
      ringPos.scale += (ringPos.target - ringPos.scale) * 0.18;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) scale(${ringPos.scale})`;

      const settled =
        drops.length === 0 &&
        Math.abs(mouse.x - ringPos.x) < 0.2 &&
        Math.abs(mouse.y - ringPos.y) < 0.2 &&
        Math.abs(ringPos.target - ringPos.scale) < 0.01;
      if (settled) {
        idle = true;
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[70] h-full w-full" aria-hidden="true" />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[70] h-7 w-7 rounded-full border border-lantern/80 opacity-0 transition-opacity duration-300"
        aria-hidden="true"
      />
    </>
  );
}
