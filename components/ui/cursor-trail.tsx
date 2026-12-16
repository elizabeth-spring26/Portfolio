"use client";

import { useEffect, useRef } from "react";

/**
 * Moving the mouse blows small soap bubbles onto the page: each one floats up,
 * wobbles, swells a little and pops. A thin ring eases after the pointer,
 * growing over anything clickable (she asked for bubbles, Dec 2026). Mouse and trackpad only (never touch), and off entirely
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

    type Drop = { x: number; y: number; r: number; life: number; vx: number; vy: number; phase: number; decay: number };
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
      // One bubble for every ~28px travelled, so it stays light.
      const steps = Math.min(4, Math.floor(dist / 28));
      for (let i = 1; i <= steps && drops.length < 60; i++) {
        drops.push({
          x: last.x + (dx * i) / steps,
          y: last.y + (dy * i) / steps,
          r: 4 + Math.random() * 9,
          life: 1,
          vx: (Math.random() - 0.5) * 0.6 + dx * 0.004,
          vy: -0.4 - Math.random() * 0.7,
          phase: Math.random() * Math.PI * 2,
          decay: 0.006 + Math.random() * 0.006,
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
        d.life -= d.decay;
        if (d.life <= 0) {
          drops.splice(i, 1);
          continue;
        }
        d.phase += 0.08;
        d.x += d.vx + Math.sin(d.phase) * 0.35;
        d.y += d.vy;
        d.vy *= 0.995;
        // Swell slightly as it rises; the last moments are the pop.
        const popping = d.life < 0.12;
        const r = d.r * (1 + (1 - d.life) * 0.35) * (popping ? 1 + (0.12 - d.life) * 4 : 1);
        const a = popping ? d.life / 0.12 : Math.min(1, (1 - d.life) * 8);
        // Film: faint orange body, darker rim, white glint.
        const body = ctx.createRadialGradient(d.x, d.y, r * 0.55, d.x, d.y, r);
        body.addColorStop(0, `rgba(217,119,43,${0.04 * a})`);
        body.addColorStop(1, `rgba(217,119,43,${0.22 * a})`);
        ctx.fillStyle = body;
        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = popping ? 0.6 : 1;
        ctx.strokeStyle = `rgba(217,119,43,${0.65 * a})`;
        ctx.stroke();
        ctx.fillStyle = `rgba(255,255,255,${0.85 * a})`;
        ctx.beginPath();
        ctx.ellipse(d.x - r * 0.38, d.y - r * 0.4, r * 0.22, r * 0.12, -0.7, 0, Math.PI * 2);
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
