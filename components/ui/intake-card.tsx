import Image from "next/image";

/**
 * A recreated Part 1 of the Greene and Hafer intake form, built in HTML with
 * the firm's logo. Every selection is sample data and is labelled as such:
 * never show a real client, inquiry, name, email or phone number here.
 * The questions follow the writeup: employee or employer first, then one or
 * more issues.
 */
const issues = [
  { label: "Unpaid wages", on: true },
  { label: "Wrongful termination", on: true },
  { label: "Discrimination", on: false },
];

export function IntakeCard({ className }: { className?: string }) {
  return (
    <figure
      className={`relative flex flex-col items-center justify-center overflow-hidden bg-[#e9e6dd] p-[5%] ${className ?? ""}`}
      aria-label="Example of the Greene and Hafer intake form with sample answers"
    >
      <div className="w-full max-w-[340px] rounded-[6px] bg-white px-4 py-3 text-ink shadow-[0_18px_40px_-22px_rgba(26,28,26,0.55)]">
        <div className="flex items-start justify-between gap-3">
          <Image
            src="/projects/greene-hafer-logo.png"
            alt="Greene & Hafer, Employment Law"
            width={252}
            height={84}
            className="h-auto w-[42%]"
          />
          <span className="label rounded-full border border-ink/20 px-2 py-0.5 text-[8px] text-ink/55">Sample data</span>
        </div>

        <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-ink/50">Part 1 of 2 · Inquiry</p>

        <p className="mt-2 text-[12px] font-medium">Are you an employee or an employer?</p>
        <div className="mt-1.5 grid grid-cols-2 gap-1.5 text-[11px]">
          <span className="flex items-center gap-1.5 rounded-[4px] border border-[#1f4fa3] bg-[#1f4fa3]/[0.06] px-2 py-1">
            <span className="h-2.5 w-2.5 rounded-full border-[3px] border-[#1f4fa3]" aria-hidden="true" />
            Employee
          </span>
          <span className="flex items-center gap-1.5 rounded-[4px] border border-ink/15 px-2 py-1 text-ink/60">
            <span className="h-2.5 w-2.5 rounded-full border border-ink/30" aria-hidden="true" />
            Employer
          </span>
        </div>

        <p className="mt-2.5 text-[12px] font-medium">
          What is this about? <span className="font-normal text-ink/50">Choose all that apply</span>
        </p>
        <ul className="mt-1.5 flex flex-wrap gap-1.5 text-[11px]">
          {issues.map((i) => (
            <li
              key={i.label}
              className={
                i.on
                  ? "flex items-center gap-1 rounded-full border border-[#1f4fa3] bg-[#1f4fa3]/[0.06] px-2.5 py-0.5"
                  : "rounded-full border border-ink/15 px-2.5 py-0.5 text-ink/60"
              }
            >
              {i.on && <span aria-hidden="true">✓</span>}
              {i.label}
            </li>
          ))}
        </ul>

        <div className="mt-3 flex justify-end">
          <span className="rounded-[4px] bg-[#1f4fa3] px-3 py-1.5 text-[11px] text-white">Continue to Part 2 →</span>
        </div>
      </div>
    </figure>
  );
}
