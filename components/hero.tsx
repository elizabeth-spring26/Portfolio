import Image from "next/image";
import { site } from "@/content/site";

const recently = [
  "Exploring voice restoration in Vietnam as a research project",
  "Helped three startups reach 3,000+ users and 3M+ views on TikTok",
  "Running partnerships at Babson's AI Lab, The Generator (Anthropic, OpenAI, Cursor, GitHub)",
];

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** Feathers the rectangular photo into the black ground. */
const FEATHER = "radial-gradient(ellipse 60% 56% at 50% 42%, #000 44%, transparent 86%)";

/**
 * Her head, hair and shoulders, traced by hand on headshot.jpg (1080x1920)
 * with a soft edge. The viewBox is the part of the photo the 3:4 frame shows
 * (object-position 50% 92% crops 441.6px off the top), so the outline stays
 * on her at every size. A second copy of the portrait, masked to this shape,
 * sits above the name: the name passes behind her, in front of the scenery.
 */
const OUTLINE =
  "530,795 580,780 630,785 670,805 700,830 720,870 740,920 755,980 770,1040 780,1100 800,1160 820,1220 840,1280 860,1340 870,1400 870,1460 880,1600 880,1920 300,1920 310,1600 310,1480 280,1460 250,1440 270,1380 310,1320 350,1260 380,1200 400,1140 415,1080 420,1020 425,960 430,900 435,865 460,850 490,820";
const SILHOUETTE = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 441.6 1080 1440' preserveAspectRatio='none'><filter id='f'><feGaussianBlur stdDeviation='5'/></filter><polygon points='${OUTLINE}' fill='black' filter='url(#f)'/></svg>`
)}")`;

const PORTRAIT_FRAME =
  "pointer-events-none absolute bottom-0 left-1/2 h-[62vh] -translate-x-1/2 -translate-y-[18vh] sm:h-[75vh] sm:translate-y-0 lg:h-[90vh]";

function Portrait({ cutout = false }: { cutout?: boolean }) {
  const img = (
    <Image
      src="/headshot.jpg"
      alt={cutout ? "" : "Elizabeth Tran"}
      fill
      priority
      sizes="(min-width: 1024px) 68vh, 56vh"
      className="object-cover"
      style={{ objectPosition: "50% 92%", filter: "saturate(0.72) brightness(0.95)" }}
    />
  );
  return (
    <div
      className="anim-portrait-in relative h-full"
      style={{ aspectRatio: "3 / 4", WebkitMaskImage: FEATHER, maskImage: FEATHER }}
    >
      {cutout ? (
        <div
          className="absolute inset-0"
          style={{
            WebkitMaskImage: SILHOUETTE,
            maskImage: SILHOUETTE,
            WebkitMaskSize: "100% 100%",
            maskSize: "100% 100%",
          }}
        >
          {img}
        </div>
      ) : (
        img
      )}
    </div>
  );
}

/**
 * One 100dvh composition. The name scrolls across a large, centred portrait
 * feathered into the black, passing behind her head. The meta grid, rule, and footer strip sit
 * at the bottom over a fade, so text only ever crosses the darkened lower body;
 * her face stays clear above it at every size.
 */
export function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="relative flex h-[100dvh] min-h-[640px] flex-col overflow-hidden bg-ink text-paper"
    >
      {/* Ground */}
      <div
        className="anim-fade-in absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 60% 40%, #2a2c29 0%, #1a1c1a 70%)" }}
        aria-hidden="true"
      />

      {/* Portrait: large, centred, feathered into the ground */}
      <div className={`${PORTRAIT_FRAME} z-10`}>
        <Portrait />
      </div>

      {/* Scrolling name: in front of the scenery, behind her head */}
      <div
        className="anim-fade-up absolute inset-x-0 top-[30vh] z-20 overflow-hidden lg:top-[22vh]"
        style={d(500)}
        aria-hidden="true"
      >
        <div className="marquee-track flex w-max whitespace-nowrap text-[15vh] leading-none tracking-tight text-paper sm:text-[26vh]">
          {[0, 1].map((i) => (
            <span key={i} className="pr-[8vw]">
              Elizabeth Tran
            </span>
          ))}
        </div>
      </div>

      {/* The same portrait, cut to her outline, over the name */}
      <div className={`${PORTRAIT_FRAME} z-[22]`} aria-hidden="true">
        <Portrait cutout />
      </div>

      {/* Fade under the text so it stays readable over the photo */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-[60%] bg-gradient-to-t from-ink from-35% via-ink/90 to-transparent sm:h-[42%] sm:from-0% sm:via-ink/85"
        aria-hidden="true"
      />

      {/* Pushes the text block to the bottom */}
      <div className="flex-1" aria-hidden="true" />

      {/* Meta grid. From xl it is framed on the photo: the middle track is the
          visible (unfeathered) width of the portrait, so the heading and
          "Recently" sit either side of her. */}
      <div className="relative z-30 grid grid-cols-2 gap-6 px-6 pb-6 sm:px-10 lg:grid-cols-4 lg:gap-8 xl:grid-cols-[minmax(0,1fr)_54vh_minmax(0,1fr)] xl:gap-0">
        <div className="anim-fade-up col-span-2 sm:col-span-1 xl:pr-8" style={d(1300)}>
          <h1 className="text-xl leading-tight md:text-2xl">
            Diversity Leadership
            <br />
            <span className="font-heading text-3xl font-light tracking-[0.06em] md:text-4xl">Scholar</span> at Babson
            College
          </h1>
          <a
            href={`mailto:${site.email}`}
            className="mt-4 inline-block text-sm text-paper underline decoration-paper/40 underline-offset-4 transition-opacity duration-300 hover:opacity-60"
          >
            Get in touch →
          </a>
        </div>

        <div className="hidden lg:col-start-4 lg:block xl:col-start-3 xl:flex xl:pl-8">
          <div className="anim-fade-up xl:w-[min(300px,calc(100%-2rem))]" style={d(1500)}>
            <p className="label mb-2 text-paper/60">Recently</p>
            <ul className="space-y-0.5 text-sm text-paper/90">
              {recently.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Cream rule */}
      <div className="anim-line relative z-30 mx-6 h-px bg-paper sm:mx-10" aria-hidden="true" />

      {/* Footer strip */}
      <div className="relative z-30 flex items-end justify-between gap-6 px-6 pb-5 pt-5 text-xs sm:px-10 sm:pb-8 sm:text-sm">
        <a
          href="#work"
          className="anim-fade-up text-paper/80 transition-colors duration-300 hover:text-paper"
          style={d(1500)}
        >
          See my work ↓
        </a>
        <p className="anim-fade-up text-right text-paper/70" style={d(1600)}>
          Babson College &rsquo;28
          <br />
          Business · Applied AI
        </p>
      </div>
    </section>
  );
}
