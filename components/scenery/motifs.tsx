/**
 * Small illustrated motifs: lantern, paper boat, rice stalk, skyline, bird.
 * Used on placeholders, the Design Themes page, and inside the scenes.
 * All are decorative; callers add aria-hidden or a label.
 */
type MotifProps = { className?: string };

export function Lantern({ className, glow = true }: MotifProps & { glow?: boolean }) {
  return (
    <svg viewBox="0 0 40 64" className={className} aria-hidden="true" focusable="false">
      {glow && <circle cx="20" cy="34" r="20" fill="url(#glow)" className="lantern-glow" />}
      <path d="M20 2v8" stroke="#1a1c1a" strokeWidth="1.2" />
      <rect x="14" y="10" width="12" height="4" rx="1" fill="#2d2a24" />
      <path d="M11 18c0-3 4-5 9-5s9 2 9 5v26c0 3-4 5-9 5s-9-2-9-5z" fill="#d9772b" />
      <path d="M15 14c-2 8-2 22 0 34M25 14c2 8 2 22 0 34M20 13v36" stroke="#a24f17" strokeWidth="0.9" fill="none" opacity="0.7" />
      <path d="M13 22c4 1.5 10 1.5 14 0" stroke="#ffd29a" strokeWidth="0.8" fill="none" opacity="0.6" />
      <rect x="14" y="48" width="12" height="4" rx="1" fill="#2d2a24" />
      <path d="M18 52l-1 9M20 52v10M22 52l1 9" stroke="#a24f17" strokeWidth="0.9" />
    </svg>
  );
}

export function PaperBoat({ className }: MotifProps) {
  return (
    <svg viewBox="0 0 80 44" className={className} aria-hidden="true" focusable="false">
      <path d="M4 26h72l-12 14H16z" fill="#f7f2e6" stroke="#1f3b6e" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M40 4L22 26h36z" fill="#efe7d4" stroke="#1f3b6e" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M40 4v22M16 40l24-14 24 14" stroke="#1f3b6e" strokeWidth="0.9" fill="none" opacity="0.55" />
    </svg>
  );
}

export function RiceStalk({ className }: MotifProps) {
  return (
    <svg viewBox="0 0 48 96" className={className} aria-hidden="true" focusable="false">
      <path d="M24 94C24 70 22 46 30 18" stroke="#4f6b3a" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M24 80C14 70 8 58 9 44M25 66c9-8 14-18 14-30" stroke="#6f8f4e" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {[
        [30, 18, -20],
        [33, 26, 30],
        [27, 30, -35],
        [34, 36, 35],
        [28, 40, -30],
        [35, 46, 40],
      ].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="2.6" ry="5.5" fill="#c9a24a" transform={`rotate(${r} ${x} ${y})`} />
      ))}
    </svg>
  );
}

export function SkylineMotif({ className }: MotifProps) {
  return (
    <svg viewBox="0 0 120 64" className={className} aria-hidden="true" focusable="false">
      <path
        d="M2 62V44h10v-8h8v26h6V30h10v-6h4v6h8v32h6V20l6-12 6 12v42h6V34h12v28h6V40h8v22h10V48h8v14z"
        fill="#1f3b6e"
        opacity="0.85"
      />
      {[
        [30, 36],
        [34, 44],
        [56, 28],
        [60, 38],
        [56, 48],
        [82, 40],
        [86, 50],
      ].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="2" height="3" fill="#ffc77a" />
      ))}
      <path d="M0 62.5h120" stroke="#1f3b6e" strokeWidth="1" />
    </svg>
  );
}

export function Bird({ className }: MotifProps) {
  return (
    <svg viewBox="0 0 24 10" className={className} aria-hidden="true" focusable="false">
      <path d="M1 7c3-4 7-5 11-1 4-4 8-3 11 1" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export const motifs = { lantern: Lantern, boat: PaperBoat, rice: RiceStalk, skyline: SkylineMotif } as const;
export type MotifName = keyof typeof motifs;
