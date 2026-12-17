import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/editorial";
import { media } from "@/content/media";
import { CashCard } from "@/components/ui/cash-card";
import { FadeUp } from "@/components/ui/fade-up";

const brandonLinks = [
  { label: "Course page", href: "https://student-page-share.lovable.app/" },
  { label: "Brandon's portfolio", href: "https://brandons-website-eight.vercel.app/" },
  { label: "Restaurant agent repo", href: "https://github.com/Brandon455345/Duchess" },
];

function Attribution({
  src,
  name,
  meta,
}: {
  /** Leave out for anonymous quotes. */
  src?: string;
  name: string;
  meta: string;
}) {
  return (
    <figcaption className="mt-8 flex items-center gap-3">
      {src && (
        <Image src={src} alt={name} width={44} height={44} className="h-10 w-10 rounded-full object-cover" />
      )}
      <div>
        <cite className="block text-sm not-italic">{name}</cite>
        <span className="label text-[10px] text-muted">{meta}</span>
      </div>
    </figcaption>
  );
}

const pullClass = "font-heading text-2xl font-light leading-snug tracking-[0.01em] md:text-[1.9rem]";
const fullClass = "mt-3 text-sm leading-relaxed text-ink/80";

/**
 * Full quotes are verbatim. Do not edit, shorten, or correct them. The pull
 * quotes above them are exact excerpts, marked with an ellipsis.
 */
export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative pb-20 pt-10 md:pb-28 md:pt-12">
      <div className="shell">
        <SectionHeading
          label="Testimonials"
          title="In their words"
          italic="words"
        />

        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {/* Daily Cash Agent client: anonymous. No name, photo, company, or link. */}
          <FadeUp className="rounded-[4px] border border-dashed border-ink/25 bg-mist/50 p-7 md:p-9">
            <figure>
              <p className="label text-muted">Client · Daily Cash Agent</p>
              <p className={`mt-5 ${pullClass}`}>
                &ldquo;an incredibly valuable tool&hellip; I would recommend her without
                hesitation.&rdquo;
              </p>
              <details className="group/q mt-5">
                <summary className="label inline-flex cursor-pointer list-none items-center gap-2 text-ink/70 transition-colors duration-300 hover:text-ink [&::-webkit-details-marker]:hidden">
                  <span className="group-open/q:hidden">Read full quote +</span>
                  <span className="hidden group-open/q:inline">Hide full quote −</span>
                </summary>
                <blockquote>
                  <p className={fullClass}>
                    Liz did an outstanding job building an AI-powered Daily Cash Management agent
                    that has become an incredibly valuable tool for me. She continues to provide
                    excellent support, proactively maintaining the agent and quickly resolving any
                    bugs that arise, making the entire solution reliable and hugely helpful to our
                    daily workflow. I would recommend her without hesitation.
                  </p>
                </blockquote>
              </details>

              <CashCard className="mt-8 max-w-[360px]" />

              <Attribution
                name="Anonymous client"
                meta="Co-founder"
              />
            </figure>
          </FadeUp>

          {/* Brandon */}
          <FadeUp className="rounded-[4px] border border-dashed border-ink/25 bg-mist/50 p-7 md:p-9" delay={0.08}>
            <figure>
              <p className="label text-muted">Student · AI Agents Course</p>
              <p className={`mt-5 ${pullClass}`}>
                &ldquo;The course was amazing and opened my mind to different paths&hellip;&rdquo;
              </p>
              <details className="group/q mt-5">
                <summary className="label inline-flex cursor-pointer list-none items-center gap-2 text-ink/70 transition-colors duration-300 hover:text-ink [&::-webkit-details-marker]:hidden">
                  <span className="group-open/q:hidden">Read full quote +</span>
                  <span className="hidden group-open/q:inline">Hide full quote −</span>
                </summary>
                <blockquote>
                  <p className={fullClass}>
                    The course was amazing and opened my mind to different paths that I could venture
                    too. Additionally, the lessons were very helpful and straightforward, which is
                    nice for someone who is a slow learner
                  </p>
                </blockquote>
                <p className="label mt-8 text-ink/70">5 sessions · 10 hours · 1:1</p>
                <p className="mt-2 text-sm text-muted">
                  Agent fundamentals, Claude Code, and building and selling his first AI agent.
                </p>
                <ul className="mt-3 space-y-1">
                  {brandonLinks.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink/70 underline-offset-4 transition-colors duration-300 hover:text-ink hover:underline"
                      >
                        {l.label}
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </details>


              <Attribution
                src={media.brandon.src}
                name="Brandon"
                meta="High school student · AI Agents Course"
              />
            </figure>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
