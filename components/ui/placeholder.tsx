import { motifs, type MotifName } from "@/components/scenery/motifs";
import { cn } from "@/lib/utils";

/**
 * A painted tile for a block that has no picture yet. A motif on washed rice
 * paper, in the site palette. Deliberately no "coming soon" text.
 */
export function Placeholder({ motif, className }: { motif: MotifName; className?: string }) {
  const Motif = motifs[motif];
  return (
    <div
      className={cn("relative flex items-center justify-center overflow-hidden", className)}
      style={{
        background:
          "radial-gradient(ellipse at 30% 20%, #f7f1e3 0%, transparent 60%), radial-gradient(ellipse at 80% 90%, rgba(79,107,58,0.18) 0%, transparent 55%), linear-gradient(160deg, #ece5d3, #e1d8c0)",
      }}
      aria-hidden="true"
    >
      {/* Faint terraces across the bottom */}
      <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="absolute inset-0 h-full w-full opacity-60">
        <g filter="url(#wc-soft)">
          <path d="M0 230c60-14 120-10 200-2s140 6 200-8v80H0z" fill="#b8c39d" opacity="0.55" />
          <path d="M0 262c80-10 150-4 220 2s120 2 180-6v42H0z" fill="#93a676" opacity="0.5" />
        </g>
      </svg>
      <Motif className="relative h-[42%] w-auto drop-shadow-[0_6px_10px_rgba(26,28,26,0.15)]" />
    </div>
  );
}
