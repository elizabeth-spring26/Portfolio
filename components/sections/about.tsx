import { Eyebrow } from "@/components/ui/editorial";
import { FadeUp } from "@/components/ui/fade-up";
import { story } from "@/content/site";

/** About as one compact card. Her portrait already leads the hero. */
export function AboutSection() {
  return (
    <section id="about" className="relative py-14 md:py-20">
      <div className="shell">
        <FadeUp className="mx-auto max-w-3xl rounded-[4px] border border-dashed border-ink/25 bg-mist/50 p-7 md:p-10">
          <Eyebrow index="02" label="About" />
          <p className="mt-5 font-heading text-xl font-light leading-snug md:text-2xl">{story}</p>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink/85 md:text-base">
            <p>
              I&apos;m a junior at Babson earning a Bachelor of Science in Business Administration with a
              concentration in Applied AI. I&apos;m Partnerships Lead at The Generator, Babson&apos;s AI
              lab, and Student Lead for the AI &amp; Small Business Bootcamp (G1000 Program).
            </p>
            <p>
              Building custom AI workflows for two paying clients ($3,000+ in revenue) taught me the most
              important lesson fast: most clients ask for a tool, but what they need is a clearer problem.
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
