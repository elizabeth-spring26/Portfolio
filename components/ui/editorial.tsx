import { cn } from "@/lib/utils";

/** Sets exactly one word of a heading in ink blue. */
export function Emph({ text, word }: { text: string; word: string }) {
  const i = text.indexOf(word);
  if (i === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="text-cobalt">{word}</span>
      {text.slice(i + word.length)}
    </>
  );
}

/** A short, hand-brushed ink stroke. */
export function BrushStroke({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 10"
      className={cn("h-2.5 w-10 shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2 6.5c8-3.4 17-4.6 27-3.6 9.5.9 19 .3 33-1.6-9 2.8-19 4.9-30 5.2C22 6.8 11 6.3 2 6.5z"
        fill="currentColor"
        opacity="0.85"
      />
    </svg>
  );
}

/** `01 / Work`, with a brush stroke before it. */
export function Eyebrow({ index, label, className }: { index?: string; label: string; className?: string }) {
  return (
    <p className={cn("label flex items-center gap-3 text-muted", className)}>
      <BrushStroke className="text-paddy" />
      {index ? `${index} / ${label}` : label}
    </p>
  );
}

export function SectionHeading({
  index,
  label,
  title,
  italic,
  sub,
  className,
}: {
  index?: string;
  label: string;
  title: string;
  italic: string;
  sub?: string;
  className?: string;
}) {
  return (
    <header className={cn("mb-12 md:mb-16", className)}>
      <Eyebrow index={index} label={label} />
      <h2 className="mt-5 text-4xl uppercase leading-[1.08] tracking-[0.12em] md:text-5xl">
        <Emph text={title} word={italic} />
      </h2>
      {sub && <p className="mt-4 max-w-xl text-muted">{sub}</p>}
    </header>
  );
}

/** Outlined, never filled: status reads as metadata, not decoration. */
export function StatusPill({ status }: { status: string }) {
  return (
    <span className="label inline-flex items-center rounded-full border border-stroke px-3 py-1 text-[10px] text-ink/80">
      {status}
    </span>
  );
}
