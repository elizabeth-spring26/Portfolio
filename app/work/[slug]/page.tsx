import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Nav } from "@/components/nav";
import { ContactSection } from "@/components/sections/contact";
import { Emph, StatusPill } from "@/components/ui/editorial";
import { FadeUp } from "@/components/ui/fade-up";
import { CashCard } from "@/components/ui/cash-card";
import { VideoTile } from "@/components/ui/video-tile";
import { media, type Media } from "@/content/media";
import { caseStudies, getProject, type Project, type Tech, type Writeup } from "@/content/projects";
import { site } from "@/content/site";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const p = getProject(params.slug);
  if (!p) return {};
  const title = p.metaTitle ?? `${p.title} | Elizabeth Tran`;
  const url = `/work/${p.slug}`;
  const description = p.tldr ?? p.stat;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", siteName: "Elizabeth Tran" },
    twitter: { card: "summary_large_image", title, description },
  };
}

type Shot = NonNullable<Writeup["sections"][number]["screenshots"]>[number];

/** A screenshot with a `src`. Entries without one render nothing (no placeholders on the live site). */
function Screenshot({ shot }: { shot: Shot & { src: string } }) {
  return (
    <figure>
      <div
        className="relative w-full overflow-hidden border border-stroke bg-mist"
        style={{ aspectRatio: shot.width && shot.height ? `${shot.width} / ${shot.height}` : "16 / 10" }}
      >
        <Image
          src={shot.src}
          alt={shot.alt ?? shot.label}
          fill
          sizes="(min-width: 768px) 560px, 100vw"
          className="object-contain"
        />
      </div>
      <figcaption className="label mt-3 text-muted">{shot.label}</figcaption>
    </figure>
  );
}

function WriteupBody({ writeup }: { writeup: Writeup }) {
  return (
    <div className="mt-16 md:mt-24">
      {writeup.sections.map((s) => (
        <div key={s.heading}>
          <FadeUp>
            <section className="grid gap-4 border-t border-stroke py-10 md:grid-cols-12">
              <h2 className="text-2xl tracking-tight md:col-span-4 md:text-3xl">{s.heading}</h2>
              <div className="md:col-span-8">
                {s.body && <p className="text-xl leading-relaxed">{s.body}</p>}
                {s.bullets && (
                  <ul className="mt-6 space-y-5">
                    {s.bullets.map((b) => (
                      <li key={b.text} className="flex gap-4 text-lg leading-relaxed text-ink/90">
                        <span className="mt-[0.7em] h-px w-4 shrink-0 bg-ink/50" aria-hidden="true" />
                        <span>
                          {b.lead && <span className="text-ink">{b.lead} </span>}
                          {b.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          </FadeUp>

          {s.screenshots?.some((x) => x.src) && (
            <FadeUp>
              <div className="mb-10 grid gap-6 md:grid-cols-2">
                {s.screenshots
                  .filter((x): x is Shot & { src: string } => Boolean(x.src))
                  .map((shot) => (
                    <Screenshot key={shot.label} shot={shot} />
                  ))}
              </div>
            </FadeUp>
          )}
        </div>
      ))}

    </div>
  );
}

/** Stack, why it was chosen, and her part. The same block closes every project that has one. */
function TechBody({ tech }: { tech: Tech }) {
  const rows = [
    { heading: "Why this stack", text: tech.why },
    ...(tech.part ? [{ heading: "My part", text: tech.part }] : []),
  ];
  return (
    <FadeUp>
      <section className="grid gap-4 border-t border-stroke py-10 md:grid-cols-12">
        <h2 className="text-2xl tracking-tight md:col-span-4 md:text-3xl">Stack</h2>
        <div className="md:col-span-8">
          <ul className="flex flex-wrap gap-2">
            {tech.stack.map((t) => (
              <li key={t}>
                <StatusPill status={t} />
              </li>
            ))}
          </ul>
          {tech.note && <p className="mt-4 text-sm text-muted">{tech.note}</p>}
        </div>
      </section>
      {rows.map((r) => (
        <section key={r.heading} className="grid gap-4 border-t border-stroke py-10 md:grid-cols-12">
          <h2 className="text-2xl tracking-tight md:col-span-4 md:text-3xl">{r.heading}</h2>
          <p className="text-lg leading-relaxed md:col-span-8">{r.text}</p>
        </section>
      ))}
    </FadeUp>
  );
}

/** Map list lines onto the case study outline. */
const LINE_TO_SECTION: Record<string, string> = {
  Problem: "Users & problem",
  "What I learned": "Research",
  "What I decided": "Decision & tradeoffs",
  Approach: "Decision & tradeoffs",
  "What I built": "What shipped",
  "What I did": "What shipped",
  Result: "Results",
};

const ORDER = [
  "Context",
  "Users & problem",
  "Research",
  "Options I considered",
  "Decision & tradeoffs",
  "What shipped",
  "Results",
  "What I'd do next",
];

/** Only sections with real content render. Nothing is padded out. */
function sectionsFor(p: Project) {
  const map = new Map<string, string>();
  for (const l of p.lines) {
    const key = LINE_TO_SECTION[l.label] ?? l.label;
    map.set(key, map.has(key) ? `${map.get(key)} ${l.text}` : l.text);
  }
  for (const [k, v] of Object.entries(p.caseStudy ?? {})) if (v) map.set(k, v);
  return ORDER.filter((k) => map.has(k)).map((k) => ({ label: k, text: map.get(k)! }));
}

export default function CaseStudy({ params }: Params) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const i = caseStudies.indexOf(project);
  const next = caseStudies[(i + 1) % caseStudies.length];
  const sections = sectionsFor(project);
  const { image, visual } = project;
  const cardMedia = media[project.media] as Media | null;
  // The image sits after the problem, before the decisions.
  const imageAfter = Math.min(1, sections.length - 1);

  return (
    <>
      <Nav />
      <main id="main" className="bg-paper pt-32 md:pt-40">
        <article className="shell">
          <Link
            href="/#work"
            className="label text-muted transition-colors duration-300 hover:text-ink"
          >
            {project.writeup ? "← Back to work" : "← All work"}
          </Link>

          <header className="mt-10 max-w-4xl">
            {(project.meta ?? project.role) && (
              <p className="label mb-5 text-muted">{project.meta ?? project.role}</p>
            )}
            <h1 className="text-5xl leading-[1.02] tracking-tight md:text-7xl">
              <Emph text={project.title} word={project.italic} />
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-ink/85">{project.tldr ?? project.stat}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              {project.status && <StatusPill status={project.status} />}
              <span className="label text-muted">
                {(project.tags.length ? project.tags : project.mapTags).join(" · ")}
              </span>
            </div>
          </header>

          {/* No write-up yet: the card's picture, large. Nothing else is added. */}
          {!project.writeup && sections.length === 0 && cardMedia && (
            <FadeUp>
              {cardMedia.video ? (
                <div className="mx-auto mt-14 aspect-[9/16] w-full max-w-[360px] overflow-hidden border border-stroke bg-mist md:mt-20">
                  <VideoTile
                    src={cardMedia.video}
                    poster={cardMedia.src}
                    label={cardMedia.alt}
                    position={cardMedia.position}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div
                  className="relative mt-14 w-full overflow-hidden border border-stroke bg-white md:mt-20"
                  style={{ aspectRatio: `${cardMedia.width} / ${cardMedia.height}` }}
                >
                  <Image
                    src={cardMedia.src}
                    alt={cardMedia.alt}
                    fill
                    sizes="(min-width: 1200px) 1100px, 100vw"
                    className={cardMedia.fit === "contain" ? "object-contain p-6" : "object-cover"}
                  />
                </div>
              )}
            </FadeUp>
          )}

          {project.writeup ? (
            <WriteupBody writeup={project.writeup} />
          ) : (
          <div className={sections.length ? "mt-16 md:mt-24" : "mt-14"}>
            {sections.map((s, idx) => (
              <div key={s.label}>
                <FadeUp>
                  <section className="grid gap-4 border-t border-stroke py-10 md:grid-cols-12">
                    <h2 className="label text-muted md:col-span-4">{s.label}</h2>
                    <p className="text-xl leading-relaxed md:col-span-8">{s.text}</p>
                  </section>
                </FadeUp>

                {visual === "cash-card" && idx === imageAfter && (
                  <FadeUp>
                    <div className="mb-10 flex justify-center border border-stroke bg-mist/60 py-10">
                      <CashCard className="aspect-[4/3] w-full max-w-[420px]" />
                    </div>
                  </FadeUp>
                )}

                {image && idx === imageAfter && (
                  <FadeUp>
                    <div
                      className="relative mb-10 w-full overflow-hidden border border-stroke"
                      style={{
                        aspectRatio: image.width > image.height ? `${image.width} / ${image.height}` : "16 / 10",
                      }}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 1200px) 1100px, 100vw"
                        className={image.width > image.height ? "object-cover" : "object-contain bg-mist"}
                      />
                    </div>
                  </FadeUp>
                )}
              </div>
            ))}
          </div>
          )}

          {project.tech && <TechBody tech={project.tech} />}

          {project.writeup && (
            <a
              href={`mailto:${site.email}`}
              className="mt-4 inline-block text-lg text-ink underline decoration-ink/40 underline-offset-4 transition-opacity duration-300 hover:opacity-60"
            >
              Get in touch →
            </a>
          )}

          <Link
            href={`/work/${next.slug}`}
            className="group mt-10 flex items-center justify-between border-y border-stroke py-8"
          >
            <span>
              <span className="label block text-muted">Next project</span>
              <span className="mt-2 block text-3xl tracking-tight md:text-4xl">
                <Emph text={next.title} word={next.italic} />
              </span>
            </span>
            <ArrowRight
              className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink"
              aria-hidden="true"
            />
          </Link>
        </article>

        <ContactSection />
      </main>
    </>
  );
}
