/**
 * A recreated Part 2 of the law firm intake form, built in HTML: the person's
 * answer, then the AI follow-up question that asks for what the attorneys
 * need. Unbranded on purpose (she asked for no client name on the card).
 * Every answer is sample data and is labelled as such: never show a real
 * client, inquiry, name, email or phone number here.
 */
const chosen = ["Employee", "Unpaid wages", "Wrongful termination"];

export function IntakeCard({ className }: { className?: string }) {
  return (
    <figure
      className={`relative flex flex-col justify-center overflow-hidden bg-white ${className ?? ""}`}
      aria-label="Example of the intake form's AI follow-up question, with sample answers"
    >
      {/* The form itself fills the card, cropped to the form with no frame around it */}
      <div className="mx-auto w-full max-w-[400px] px-5 py-4 text-ink">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/50">Part 2 of 2 · Details</p>
          <span className="label rounded-full border border-ink/20 px-2 py-0.5 text-[8px] text-ink/55">Sample data</span>
        </div>

        {/* What they picked in Part 1 */}
        <ul className="mt-2 flex flex-wrap gap-1 text-[10px]">
          {chosen.map((c) => (
            <li key={c} className="rounded-full bg-ink/[0.06] px-2 py-0.5 text-ink/70">
              {c}
            </li>
          ))}
        </ul>

        <p className="mt-2.5 text-[12px] font-medium">What happened?</p>
        <p className="mt-1 rounded-[4px] border border-ink/15 px-2 py-1.5 text-[11px] leading-snug text-ink/80">
          My last two paychecks were short, and I was let go a week after I asked HR about it.
        </p>

        {/* The AI follow-up, shaped by the answers above */}
        <div className="mt-2.5 rounded-[4px] border border-[#1f4fa3]/30 bg-[#1f4fa3]/[0.06] px-2.5 py-2">
          <p className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#1f4fa3]">
            <span aria-hidden="true">✦</span> AI follow-up
          </p>
          <p className="mt-1 text-[11px] leading-snug">
            About when were those paychecks, and do you have pay stubs or emails with HR that show it?
          </p>
          <p className="mt-1.5 flex items-center gap-1 text-[11px] text-ink/40">
            Type your answer
            <span className="inline-block h-3 w-px animate-pulse bg-ink/50" aria-hidden="true" />
          </p>
        </div>
      </div>
    </figure>
  );
}
