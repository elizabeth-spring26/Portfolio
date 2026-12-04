/**
 * The journey, painted in SVG: Vietnam → the crossing → New England / Babson →
 * the city. Original scenery only. Each scene is a stack of layers (far to
 * near) so <Scene> can give them gentle parallax; <FlatScene> stacks the
 * same layers still, for small tiles.
 *
 * Every layer shares the same 1600×900 canvas, anchored to the bottom.
 */
import type { ReactNode } from "react";

export type Layer = { depth: number; node: ReactNode };

const W = 1600;
const H = 900;

function Canvas({ children, align = "xMidYMax" }: { children: ReactNode; align?: string }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio={`${align} slice`}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/** Deterministic pseudo-random, so server and client paint the same scene. */
function rand(seed: number) {
  // Scramble the seed so neighbouring seeds don't start on the same value.
  let s = ((Math.imul(seed ^ 0x9e3779b9, 2654435761) >>> 0) % 2147483646) + 1;
  for (let i = 0; i < 3; i++) s = (s * 16807) % 2147483647;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** A soft, wavy band across the canvas: the edge of a hill or terrace. */
function ridge(y: number, amp: number, waves: number, seed: number, bottom = H) {
  const r = rand(seed);
  const pts: string[] = [`M0 ${y}`];
  const step = W / waves;
  for (let i = 0; i < waves; i++) {
    const x1 = i * step + step / 3;
    const x2 = i * step + (2 * step) / 3;
    const x = (i + 1) * step;
    const y1 = y + (r() - 0.5) * amp * 2;
    const y2 = y + (r() - 0.5) * amp * 2;
    const yy = y + (r() - 0.5) * amp;
    pts.push(`C${x1.toFixed(0)} ${y1.toFixed(0)} ${x2.toFixed(0)} ${y2.toFixed(0)} ${x.toFixed(0)} ${yy.toFixed(0)}`);
  }
  pts.push(`V${bottom} H0 Z`);
  return pts.join(" ");
}

function Clouds({ y, opacity = 0.8, color = "#fbf7ee", seed = 1, slow = false }: { y: number; opacity?: number; color?: string; seed?: number; slow?: boolean }) {
  const r = rand(seed);
  const puffs = Array.from({ length: 5 }, (_, i) => ({
    cx: 120 + i * 340 + r() * 120,
    cy: y + (r() - 0.5) * 60,
    rx: 140 + r() * 120,
    ry: 26 + r() * 22,
  }));
  return (
    <g className={slow ? "drift-slow" : "drift"} opacity={opacity}>
      <g filter="url(#cloud)" fill={color}>
        {puffs.map((p, i) => (
          <ellipse key={i} {...p} />
        ))}
      </g>
    </g>
  );
}

function Sky({ id, stops }: { id: string; stops: [string, string][] }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          {stops.map(([o, c]) => (
            <stop key={o} offset={o} stopColor={c} />
          ))}
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id})`} />
    </>
  );
}

function GlowLantern({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="26" fill="url(#glow)" className="flicker" />
      <path d="M0 -16v-8" stroke="#2d2a24" strokeWidth="1.2" />
      <ellipse rx="7" ry="10" fill="#e07f2f" />
      <path d="M-7 0h14" stroke="#a24f17" strokeWidth="0.8" opacity="0.6" />
      <rect x="-3.5" y="-12" width="7" height="2.5" fill="#2d2a24" />
      <rect x="-3.5" y="9.5" width="7" height="2.5" fill="#2d2a24" />
    </g>
  );
}

/* ── 1. Vietnam: misty terraces, buffalo, village, lanterns at dusk ── */

function Buffalo({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#2f322c">
      <path d="M0 0c4-10 18-14 34-13 12 1 20 4 24 10 3 5 1 11-4 13H6C1 10-2 5 0 0z" />
      <path d="M54 -6c6-5 13-5 17 0 3 4 2 9-3 11-4 1-9 0-12-3z" />
      <path d="M62 -8c-3-6-9-9-16-8 6 2 9 5 10 9M68 -8c3-6 9-9 16-8-6 2-9 5-10 9" fill="none" stroke="#2f322c" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M8 9l-1 12M16 10v12M44 10v12M51 9l1 12" stroke="#2f322c" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M0 2c-5 2-7 7-6 12" stroke="#2f322c" strokeWidth="1.4" fill="none" />
    </g>
  );
}

function House({ x, y, s = 1, lit = true }: { x: number; y: number; s?: number; lit?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-26" y="-22" width="52" height="30" fill="#ece2cc" />
      <rect x="-6" y="-12" width="12" height="20" fill="#4a3a2a" />
      {lit && <rect x="-20" y="-14" width="9" height="8" fill="#f2a44f" />}
      <path d="M-40 -18c14 2 26-6 40-22 14 16 26 24 40 22l-6 -8c-12 0-22-8-34-22-12 14-22 22-34 22z" fill="#3b3a33" />
      <path d="M-40 -18c14 4 26-4 40-20 14 16 26 24 40 20" stroke="#2a2925" strokeWidth="2" fill="none" />
    </g>
  );
}

function Palm({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="#3f5a33" strokeWidth="3" strokeLinecap="round">
      <path d="M0 0c2-30 6-55 4-80" strokeWidth="4" stroke="#5a4b38" />
      <path d="M4 -80c-14-6-28-2-38 8M4 -80c14-8 30-6 40 4M4 -80c-6-12-18-18-30-18M4 -80c8-12 20-16 32-14M4 -80c0-10 2-18 8-24" />
    </g>
  );
}

export function vietnamLayers(): Layer[] {
  const bands = Array.from({ length: 8 }, (_, i) => i);
  const greens = ["#9fb383", "#8aa66e", "#7a9a5e", "#6c8d52", "#5f8048", "#55753f", "#4b6a38", "#425f31"];
  return [
    {
      depth: 0,
      node: (
        <Canvas>
          <Sky id="vn-sky" stops={[["0", "#f4ead6"], ["0.45", "#f3dcb4"], ["0.75", "#e9c79a"], ["1", "#d9b88c"]]} />
          <circle cx="1180" cy="330" r="70" fill="#f8d9a4" opacity="0.85" filter="url(#wc-soft)" />
          <Clouds y={180} seed={3} opacity={0.75} />
          <Clouds y={300} seed={9} opacity={0.5} slow />
        </Canvas>
      ),
    },
    {
      depth: 0.15,
      node: (
        <Canvas>
          <g filter="url(#haze)" opacity="0.75">
            <path d={ridge(430, 70, 5, 4)} fill="#aebcb2" />
          </g>
          <g filter="url(#wc-soft)" opacity="0.85">
            <path d={ridge(500, 55, 6, 12)} fill="#93a898" />
          </g>
          {/* Mist pooled in the valley */}
          <rect y="520" width={W} height="80" fill="#f6efe0" opacity="0.55" filter="url(#cloud)" />
        </Canvas>
      ),
    },
    {
      depth: 0.35,
      node: (
        <Canvas>
          <g filter="url(#wc)">
            <path d={ridge(590, 30, 4, 21)} fill="#7f9b72" />
            {/* Village on the far terraces */}
            <Palm x={1040} y={598} s={0.9} />
            <House x={1120} y={600} s={0.9} />
            <House x={1230} y={590} s={0.75} />
            <House x={1320} y={604} s={0.85} />
            <Palm x={1400} y={600} s={0.75} />
          </g>
          <path d="M1080 560 Q1200 540 1360 560" stroke="#2d2a24" strokeWidth="0.8" fill="none" opacity="0.6" />
          <GlowLantern x={1120} y={562} s={0.8} />
          <GlowLantern x={1200} y={552} s={0.7} />
          <GlowLantern x={1290} y={553} s={0.75} />
          <GlowLantern x={1355} y={560} s={0.65} />
        </Canvas>
      ),
    },
    {
      depth: 0.6,
      node: (
        <Canvas>
          <g filter="url(#wc)">
            {bands.map((i) => (
              <g key={i}>
                <path d={ridge(640 + i * 34, 16 + i * 2, 5, 40 + i)} fill={greens[i]} />
                {/* Water in each paddy catches the sky */}
                <path d={ridge(640 + i * 34, 16 + i * 2, 5, 40 + i, 640 + i * 34 + 6)} fill="#e9dcc0" opacity="0.35" />
              </g>
            ))}
          </g>
          <Buffalo x={420} y={738} s={0.9} />
        </Canvas>
      ),
    },
    {
      depth: 0.9,
      node: (
        <Canvas>
          {/* Foreground grass */}
          <g filter="url(#wc)" fill="#3a5530">
            <path d={ridge(860, 18, 8, 77)} />
          </g>
          <g stroke="#2f4627" strokeWidth="2" strokeLinecap="round" fill="none">
            {Array.from({ length: 70 }, (_, i) => {
              const r = rand(100 + i);
              const x = i * 23 + r() * 12;
              const h = 30 + r() * 46;
              const lean = (r() - 0.5) * 24;
              return <path key={i} d={`M${x} 900 q${lean / 2} ${-h / 2} ${lean} ${-h}`} />;
            })}
          </g>
        </Canvas>
      ),
    },
  ];
}

function BoatShape() {
  return (
    <g transform="translate(-40 -30)">
      <path d="M4 26h72l-12 14H16z" fill="#f7f2e6" stroke="#1f3b6e" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M40 4L22 26h36z" fill="#efe7d4" stroke="#1f3b6e" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M40 4v22M16 40l24-14 24 14" stroke="#1f3b6e" strokeWidth="0.9" fill="none" opacity="0.55" />
    </g>
  );
}

/* ── 2. The crossing: sky and sea, paper boats, birds ── */

export function crossingLayers(): Layer[] {
  return [
    {
      depth: 0,
      node: (
        <Canvas align="xMidYMid">
          <Sky id="sea-sky" stops={[["0", "#d9b88c"], ["0.3", "#e8dcc4"], ["0.55", "#c9d4d6"], ["0.62", "#6f8fae"], ["1", "#1f3b6e"]]} />
          <Clouds y={170} seed={14} opacity={0.85} />
          <Clouds y={310} seed={22} opacity={0.6} slow />
        </Canvas>
      ),
    },
    {
      depth: 0.3,
      node: (
        <Canvas align="xMidYMid">
          <g stroke="#e9eef0" strokeWidth="2" fill="none" opacity="0.5" strokeLinecap="round">
            {Array.from({ length: 16 }, (_, i) => {
              const r = rand(300 + i);
              const y = 590 + i * 20 + r() * 8;
              const x = r() * 1400;
              return <path key={i} d={`M${x} ${y} q40 -8 80 0 t80 0`} />;
            })}
          </g>
          {[
            [520, 220, 1.4],
            [560, 250, 1],
            [600, 210, 1.2],
            [980, 160, 1],
            [1010, 180, 0.8],
          ].map(([x, y, s], i) => (
            <path key={i} d="M0 6c6-6 12-7 18-1 6-6 12-5 18 1" transform={`translate(${x} ${y}) scale(${s})`} stroke="#3a3d3a" strokeWidth="2" fill="none" strokeLinecap="round" />
          ))}
        </Canvas>
      ),
    },
    {
      depth: 0.6,
      node: (
        <Canvas align="xMidYMid">
          {[
            [300, 640, 1.4],
            [820, 700, 2],
            [1260, 650, 1.2],
          ].map(([x, y, s], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              <g className="bob" style={{ animationDelay: `${i * 1.3}s` }}>
                <BoatShape />
              </g>
            </g>
          ))}
          <g stroke="#f2ecdf" strokeWidth="2.5" fill="none" opacity="0.7" strokeLinecap="round">
            {Array.from({ length: 10 }, (_, i) => {
              const r = rand(500 + i);
              const y = 760 + i * 14;
              const x = r() * 1500 - 60;
              return <path key={i} d={`M${x} ${y} q60 -10 120 0 t120 0`} />;
            })}
          </g>
        </Canvas>
      ),
    },
  ];
}

/* ── 3. Connecticut and Babson: autumn town, brick campus ── */

const LEAVES = ["#c8682e", "#b5532a", "#d99a3e", "#a8642d", "#8a9b4e", "#c97f36"];

function Tree({ x, y, s = 1, seed }: { x: number; y: number; s?: number; seed: number }) {
  const r = rand(seed);
  const c = () => LEAVES[Math.floor(r() * LEAVES.length)];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0v-46M0 -30l-12 -14M0 -36l10 -12" stroke="#4a3a2a" strokeWidth="4" strokeLinecap="round" />
      <g filter="url(#wc)">
        <circle cx="0" cy="-70" r="34" fill={c()} />
        <circle cx="-24" cy="-56" r="24" fill={c()} />
        <circle cx="24" cy="-54" r="26" fill={c()} />
        <circle cx="6" cy="-92" r="22" fill={c()} />
      </g>
    </g>
  );
}

function Clapboard({ x, y, s = 1, color = "#f4efe2" }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-40" y="-50" width="80" height="50" fill={color} />
      <path d="M-46 -48L0 -86l46 38z" fill="#4d4a44" />
      <rect x="-28" y="-38" width="12" height="14" fill="#f2b45f" />
      <rect x="16" y="-38" width="12" height="14" fill="#7d8aa0" />
      <rect x="-6" y="-24" width="12" height="24" fill="#5b4632" />
      <path d="M-40 -40h80M-40 -30h80M-40 -20h80M-40 -10h80" stroke="#00000014" strokeWidth="1" />
    </g>
  );
}

function Church({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-34" y="-60" width="68" height="60" fill="#f7f3ea" />
      <path d="M-40 -58L0 -92l40 34z" fill="#57534b" />
      <rect x="-12" y="-130" width="24" height="44" fill="#f7f3ea" />
      <path d="M-14 -128L0 -190l14 62z" fill="#f7f3ea" stroke="#d9d2c2" />
      <rect x="-5" y="-118" width="10" height="14" fill="#3b3a33" />
      <rect x="-8" y="-36" width="16" height="36" fill="#5b4632" />
    </g>
  );
}

function Campus({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const windows = [];
  for (let row = 0; row < 3; row++)
    for (let col = 0; col < 9; col++) {
      if (col === 4) continue;
      windows.push(<rect key={`${row}-${col}`} x={-176 + col * 40} y={-128 + row * 38} width="16" height="22" fill={row === 2 && col % 3 === 0 ? "#f2b45f" : "#f3ead8"} />);
    }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g filter="url(#wc)">
        <rect x="-190" y="-150" width="380" height="150" fill="#9a4f37" />
        <rect x="-50" y="-176" width="100" height="176" fill="#8c4631" />
        <path d="M-60 -174L0 -214l60 40z" fill="#f4efe2" />
        <path d="M-196 -148h392" stroke="#f4efe2" strokeWidth="6" />
        {/* Cupola */}
        <rect x="-16" y="-262" width="32" height="48" fill="#f4efe2" />
        <path d="M-22 -260L0 -296l22 36z" fill="#5e7d73" />
      </g>
      {windows}
      <rect x="-22" y="-60" width="44" height="60" fill="#f4efe2" />
      <path d="M-22 -60a22 22 0 0 1 44 0" fill="#f4efe2" />
      <rect x="-12" y="-46" width="24" height="46" fill="#4a3a2a" />
    </g>
  );
}

export function newEnglandLayers(focus: "town" | "campus" = "town"): Layer[] {
  const town = focus === "town";
  return [
    {
      depth: 0,
      node: (
        <Canvas>
          <Sky id={`ne-sky-${focus}`} stops={[["0", "#dfe6e6"], ["0.5", "#eee8d8"], ["1", "#efdfbf"]]} />
          <Clouds y={200} seed={31} opacity={0.9} />
          <Clouds y={330} seed={37} opacity={0.6} slow />
        </Canvas>
      ),
    },
    {
      depth: 0.2,
      node: (
        <Canvas>
          <g filter="url(#haze)" opacity="0.7">
            <path d={ridge(560, 40, 4, 44)} fill="#a9b39a" />
          </g>
          <g filter="url(#wc-soft)">
            <path d={ridge(620, 30, 5, 48)} fill="#8f9d6e" />
          </g>
        </Canvas>
      ),
    },
    {
      depth: 0.45,
      node: (
        <Canvas>
          <g filter="url(#wc)">
            <path d={ridge(720, 20, 4, 52)} fill="#7d8f55" />
          </g>
          {town ? (
            <>
              <Church x={800} y={730} s={1} />
              <Clapboard x={640} y={736} s={0.9} />
              <Clapboard x={960} y={734} s={0.85} color="#e9dcc2" />
              <Clapboard x={1100} y={740} s={0.7} color="#c9d2d6" />
            </>
          ) : (
            <Campus x={800} y={740} s={1} />
          )}
          {[180, 330, 470, 1180, 1320, 1470].map((x, i) => (
            <Tree key={x} x={x} y={738 + (i % 2) * 6} s={0.95 + (i % 3) * 0.12} seed={60 + i} />
          ))}
        </Canvas>
      ),
    },
    {
      depth: 0.85,
      node: (
        <Canvas>
          <g filter="url(#wc)">
            <path d={ridge(830, 14, 6, 90)} fill="#5f7340" />
          </g>
          {[60, 1540].map((x, i) => (
            <Tree key={x} x={x} y={880} s={1.8} seed={80 + i} />
          ))}
          {/* Fallen leaves */}
          {Array.from({ length: 40 }, (_, i) => {
            const r = rand(700 + i);
            const cx = r() * W;
            const cy = 850 + r() * 50;
            return <ellipse key={i} cx={cx} cy={cy} rx="5" ry="2.5" fill={LEAVES[i % LEAVES.length]} transform={`rotate(${(r() * 180).toFixed(0)} ${cx.toFixed(0)} ${cy.toFixed(0)})`} opacity="0.8" />;
          })}
        </Canvas>
      ),
    },
  ];
}

/* ── 4. The city: a skyline across the water, hazy, glowing, far away ── */

function skyline(seed: number, base: number, minH: number, maxH: number, width: number) {
  const r = rand(seed);
  const parts: { x: number; w: number; h: number; spire: boolean; step: boolean }[] = [];
  let x = 0;
  while (x < W) {
    const w = width * (0.5 + r());
    const center = 1 - Math.abs(x + w / 2 - W * 0.55) / (W * 0.6);
    const h = minH + (maxH - minH) * Math.max(0.15, center) * (0.45 + r() * 0.75);
    parts.push({ x, w, h, spire: r() > 0.86, step: r() > 0.6 });
    x += w + r() * 6;
  }
  return parts.map(({ x, w, h, spire, step }, i) => {
    const top = base - h;
    let d = `M${x} ${base} V${top} H${x + w} V${base} Z`;
    if (step) d += ` M${x + w * 0.2} ${top} V${top - h * 0.08} H${x + w * 0.8} V${top} Z`;
    if (spire) d += ` M${x + w / 2 - 3} ${top - (step ? h * 0.08 : 0)} L${x + w / 2} ${top - h * 0.25} L${x + w / 2 + 3} ${top - (step ? h * 0.08 : 0)} Z`;
    return { d, x, w, top, i };
  });
}

export function cityLayers(): Layer[] {
  const far = skyline(5, 630, 30, 110, 40);
  const near = skyline(17, 640, 40, 190, 44);
  const r = rand(909);
  return [
    {
      depth: 0,
      node: (
        <Canvas>
          <Sky id="city-sky" stops={[["0", "#e9e1cf"], ["0.35", "#f0d7ad"], ["0.6", "#eab27a"], ["0.72", "#c98e6b"], ["1", "#1f3b6e"]]} />
          <circle cx="820" cy="560" r="220" fill="url(#glow)" opacity="0.6" />
          <Clouds y={190} seed={41} opacity={0.6} />
          <Clouds y={320} seed={45} opacity={0.4} slow />
        </Canvas>
      ),
    },
    {
      depth: 0.15,
      node: (
        <Canvas>
          <g filter="url(#haze)" opacity="0.4" fill="#7f8aa6">
            {far.map((b) => (
              <path key={b.i} d={b.d} />
            ))}
          </g>
        </Canvas>
      ),
    },
    {
      depth: 0.3,
      node: (
        <Canvas>
          <g opacity="0.5">
            <g filter="url(#wc-soft)" fill="#40507a">
              {near.map((b) => (
                <path key={b.i} d={b.d} />
              ))}
            </g>
            {/* Lit windows */}
            <g fill="#ffc77a" className="flicker">
              {near.flatMap((b) =>
                Array.from({ length: Math.floor((640 - b.top) / 40) }, (_, k) =>
                  r() > 0.55 ? <rect key={`${b.i}-${k}`} x={b.x + 6 + r() * Math.max(1, b.w - 14)} y={b.top + 14 + k * 36} width="3" height="5" /> : null
                )
              )}
            </g>
          </g>
          {/* Haze over the skyline: somewhere being worked toward */}
          <rect y="420" width={W} height="240" fill="#f3dcb4" opacity="0.5" filter="url(#cloud)" />
        </Canvas>
      ),
    },
    {
      depth: 0.6,
      node: (
        <Canvas>
          <rect y="640" width={W} height="260" fill="#1f3b6e" />
          <rect y="640" width={W} height="40" fill="#5c6f93" opacity="0.6" filter="url(#haze)" />
          {/* Reflections */}
          <g stroke="#ffc77a" strokeWidth="2" opacity="0.5" strokeLinecap="round">
            {Array.from({ length: 34 }, (_, i) => {
              const rr = rand(1200 + i);
              const x = 300 + rr() * 1000;
              const y = 660 + rr() * 120;
              return <path key={i} d={`M${x} ${y} h${10 + rr() * 30}`} />;
            })}
          </g>
          <g stroke="#f2ecdf" strokeWidth="1.5" opacity="0.25" strokeLinecap="round" fill="none">
            {Array.from({ length: 16 }, (_, i) => {
              const rr = rand(1500 + i);
              return <path key={i} d={`M${rr() * 1500} ${720 + i * 11} q50 -6 100 0 t100 0`} />;
            })}
          </g>
        </Canvas>
      ),
    },
  ];
}

/** A flat, static stack of layers (small tiles). */
export function FlatScene({ layers, className }: { layers: Layer[]; className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      {layers.map((l, i) => (
        <div key={i} className="absolute inset-0">
          {l.node}
        </div>
      ))}
    </div>
  );
}
