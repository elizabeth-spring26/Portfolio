/**
 * Every image and video path on the site, in one place. To swap a picture,
 * drop the file in /public and change its path here. Nothing else needs to
 * change. A project block whose entry is `null` shows a painted placeholder
 * (a motif in the site palette, no "coming soon" text).
 */

export type Media = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** object-position for the crop. */
  position?: string;
  /** "contain" for logos, so nothing is cropped. */
  fit?: "cover" | "contain";
  /** A muted, looping video shown instead of the image (which becomes its poster). */
  video?: string;
};

export const media = {
  portrait: {
    src: "/headshot.jpg",
    alt: "Elizabeth Tran",
    width: 1080,
    height: 1920,
    position: "50% 88%",
  },

  // ── Project blocks ─────────────────────────────────────────────────
  "reconnecting-through-voice": {
    src: "/projects/voices-for-vietnam.png",
    alt: "ElevenLabs and Babson College logos",
    width: 1468,
    height: 360,
    fit: "contain",
  },
  // TODO: add a screenshot with FAKE SAMPLE DATA ONLY (no real client, name, email or phone).
  "law-firm-intake": null,
  // Uses the built-in <CashCard /> (sample data), not a photo.
  "daily-cash-agent": null,
  "babson-ai-hackathon": {
    src: "/projects/buildathon.png",
    alt: "Hackathon participants with The Generator banner outside Richard Knight Auditorium, Babson College",
    width: 1109,
    height: 721,
    position: "50% 60%",
  },
  "small-business-ai-bootcamp": {
    src: "/projects/g1000.png",
    alt: "The G1000 Program team in their Generator shirts at Babson's AI lab",
    width: 817,
    height: 537,
    position: "50% 50%",
  },
  "squishy-shop": {
    src: "/projects/squishy.jpg",
    alt: "Elizabeth using hand tracking to squish a virtual wax squishy, which fractures on screen",
    width: 540,
    height: 960,
    position: "50% 70%",
    video: "/projects/squishy.mp4",
  },

  // ── Testimonials ───────────────────────────────────────────────────
  david: { src: "/testimonials/david.png", alt: "David Reinfeld", width: 88, height: 88 },
  brandon: { src: "/testimonials/brandon.png", alt: "Brandon", width: 88, height: 88 },
  dailyCashShot: {
    src: "/testimonials/daily-cash-agent.jpeg",
    alt: "Telegram bot delivering a daily cash position report with current balance, pending charges, and net cash for the next day",
    width: 739,
    height: 1600,
  },
} satisfies Record<string, Media | null>;

export type MediaKey = keyof typeof media;
