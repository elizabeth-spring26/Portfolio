import { site } from "@/content/site";
import { Emph, Eyebrow } from "@/components/ui/editorial";
import { Scene } from "@/components/scenery/scene";
import { cityLayers } from "@/components/scenery/scenes";
import { Lantern } from "@/components/scenery/motifs";

/**
 * The next chapter: a city across the water, hazy and glowing in the
 * distance. NYC-inspired, not a real skyline. A lantern floats over the
 * water; its thread runs back up the page to Reconnecting Through Voice.
 */
export function ContactSection() {
  return (
    <section id="contact" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <Scene layers={cityLayers()} />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/5 bg-gradient-to-b from-paper to-transparent" aria-hidden="true" />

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

      {/* The lantern on the water, where the thread ends */}
      <div className="pointer-events-none relative z-10 flex-1" aria-hidden="true">
        <div className="bob absolute bottom-[16%] left-[12%] md:left-[18%]">
          <Lantern className="h-14 w-auto md:h-16" />
          <span data-thread-end className="absolute left-1/2 top-0 h-px w-px" />
        </div>
      </div>

      <footer className="shell relative z-10 flex flex-col gap-4 pb-8 pt-6 text-xs text-paper/80 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span>© 2026 Elizabeth Tran</span>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-300 hover:text-paper"
          >
            LinkedIn
          </a>
          {site.resume && (
            <a href={site.resume} className="transition-colors duration-300 hover:text-paper">
              Resume
            </a>
          )}
        </div>
        <span>Babson College &rsquo;28 · Business · Applied AI</span>
      </footer>
    </section>
  );
}
