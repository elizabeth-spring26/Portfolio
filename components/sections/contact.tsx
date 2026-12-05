import { site } from "@/content/site";
import { Emph, Eyebrow } from "@/components/ui/editorial";
import Image from "next/image";

/**
 * The next chapter: a watercolor city across the water at dusk (Higgsfield,
 * not a real skyline). The painted lantern on the water is where the thread
 * from Reconnecting Through Voice ends. The image keeps its 16:9 shape from
 * md up, so the anchor sits on the lantern at every width.
 */
export function ContactSection() {
  return (
    <section id="contact" className="relative flex flex-col overflow-hidden">
      <div className="shell relative z-10 pt-24 md:pt-32">
        <Eyebrow label="The city · The next chapter" className="text-ink/75" />
        <h2 className="mt-5 text-4xl uppercase tracking-[0.12em] md:text-6xl">
          <Emph text="Let's build something" word="build" />
        </h2>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={`mailto:${site.email}`}
            className="rounded-full bg-ink px-7 py-3.5 text-paper transition-colors duration-300 hover:bg-lantern hover:text-ink"
          >
            Email me ↗
          </a>
          {site.resume ? (
            <a
              href={site.resume}
              download
              className="rounded-full border border-ink/40 bg-paper/40 px-7 py-3.5 backdrop-blur-sm transition-colors duration-300 hover:border-ink hover:bg-lantern"
            >
              Download resume
            </a>
          ) : (
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-ink/40 bg-paper/40 px-7 py-3.5 backdrop-blur-sm transition-colors duration-300 hover:border-ink hover:bg-lantern"
            >
              LinkedIn ↗
            </a>
          )}
        </div>
      </div>

      {/* The city, its pale sky tucked under the buttons */}
      <div className="relative -mt-4 min-h-[52svh] w-full md:-mt-[7vw] md:aspect-[16/9] md:min-h-0" aria-hidden="true">
        <Image src="/journey/city.webp" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-paper to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-paper/90 to-transparent" />
        <span data-thread-end className="absolute left-[53.2%] top-[78.7%] h-px w-px" />
      </div>

      <footer className="shell absolute inset-x-0 bottom-0 z-10 flex flex-col gap-4 pb-8 pt-6 text-xs text-ink/75 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span>© 2026 Elizabeth Tran</span>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-300 hover:text-ink"
          >
            LinkedIn
          </a>
          {site.resume && (
            <a href={site.resume} className="transition-colors duration-300 hover:text-ink">
              Resume
            </a>
          )}
        </div>
        <span>Babson College &rsquo;28 · Business · Applied AI</span>
      </footer>
    </section>
  );
}
