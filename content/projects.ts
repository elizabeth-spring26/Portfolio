import { media, type Media, type MediaKey } from "./media";

/**
 * Selected work. Verified facts only: every line here is already true on the
 * live site or was written by Elizabeth. Optional fields stay empty rather than
 * guessed. Case study pages render only the sections that have content, so
 * filling a field here is all it takes to add it.
 */

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** object-position for the 4:3 crop. */
  position?: string;
};

export type ProjectLine = { label: string; text: string };

/** One headed section of a written case study. */
export type WriteupSection = {
  heading: string;
  body?: string;
  bullets?: { lead?: string; text: string }[];
  /** Screenshots shown after this section. Entries without `src` are hidden. */
  screenshots?: { label: string; src?: string; alt?: string; width?: number; height?: number }[];
};

/** A case study written out in full, rendered instead of the auto-built sections. */
export type Writeup = {
  sections: WriteupSection[];
};

/** The technical part of a project page: what it is built with, why, and her part in it. */
export type Tech = {
  stack: string[];
  why: string;
  /** What she built herself, on shared projects. */
  part?: string;
  /** Muted note under the stack. */
  note?: string;
};

export type Project = {
  slug: string;
  title: string;
  /** The one word in the title set in accent colour. Must appear in `title`. */
  italic: string;

  // ── Project map block: image + name | role + ONE line + 2–3 tags ──
  /** Shown after the name as "Name | Role". Leave out when unknown. */
  role?: string;
  /** The one stat or line on the block. Her words, cut, never rephrased. */
  stat: string;
  /** 2–3 small uppercase tags on the block. */
  mapTags: string[];
  /** Key into content/media.ts. A null entry shows a painted placeholder. */
  media: MediaKey;
  /** Same size as every block; only shows the logos over the village scene and anchors the lantern thread. */
  featured?: boolean;
  /** Kept in the data but not shown anywhere (no block, no page) until she adds it back. */
  hidden?: boolean;

  // ── Case study page (only for projects with lines or a writeup) ──
  tags: string[];
  status?: "Shipped" | "In progress" | "Ongoing" | "In testing";
  /** Mono eyebrow on the case study page: role / timeline / team, where known. */
  meta?: string;
  /** One-line TL;DR on the case study page. */
  tldr?: string;
  /** Unlabelled one-line summary shown in the Work list instead of `lines`. */
  summary?: string;
  /** The labelled lines shown in the Work list (Problem first, Result last). */
  lines: ProjectLine[];
  /** Full browser-tab / link-preview title, when it should differ from the default. */
  metaTitle?: string;
  writeup?: Writeup;
  /** Stack, "Why this stack" and "My part", shown at the end of the project page. */
  tech?: Tech;
  image?: ProjectImage | Media;
  /** A built-in HTML visual used instead of a photo. */
  visual?: "cash-card" | "intake-card";
  /** Case study sections beyond the lines above. Leave empty until written. */
  caseStudy?: Partial<
    Record<
      "Context" | "Research" | "Options I considered" | "What I'd do next",
      string
    >
  >;
};

const allProjects: Project[] = [
  {
    slug: "reconnecting-through-voice",
    title: "Reconnecting Through Voice",
    italic: "Voice",
    role: "Founder & Researcher",
    stat: "AI voice restoration research in Vietnam, supported by ElevenLabs and the Babson Social Innovation Fund",
    mapTags: ["AI", "Social Impact", "Voice"],
    media: "reconnecting-through-voice",
    featured: true,
    tags: [],
    lines: [],
  },
  {
    // Never name the firm (she asked, Dec 2026) or any individual person in this entry.
    slug: "law-firm-intake",
    role: "Client project",
    stat: "15–20 weekly inquiries for a three-attorney firm",
    mapTags: ["Process mapping", "TypeScript", "Client project"],
    media: "law-firm-intake",
    visual: "intake-card",
    title: "AI Intake Tool for a Three-Attorney Law Firm",
    italic: "Intake",
    tags: ["Process mapping", "TypeScript", "Client project"],
    status: "In testing",
    meta: "Client project · Boston, MA",
    tldr: "A screening form and dashboard for a three-attorney employment law firm",
    summary:
      "A screening form and dashboard that sorts 15–20 weekly inquiries for a three-attorney firm",
    lines: [],
    metaTitle: "AI Intake Tool for a Three-Attorney Law Firm | Elizabeth Tran",
    writeup: {
      sections: [
        {
          heading: "The problem",
          body: "The firm gets 15–20 inquiries a week through its website and phone, and only about 1 in 10 is worth pursuing. Attorneys were spending time screening them one by one, and inquiries could take a while to get answered.",
        },
        {
          heading: "What I did",
          body: "I started with the firm's existing phone screening questions and mapped how an inquiry should be sorted before building anything. Then I built a two-part intake form with a technical partner:",
          bullets: [
            {
              lead: "Part 1",
              text: "takes basic details and asks what the inquiry is about. It asks first whether the person is an employee or an employer, then shows different questions and lets them pick more than one issue.",
            },
            {
              lead: "Part 2",
              text: "is optional. People can add details like job title, pay and dates, and the follow-up questions depend on what they chose in Part 1. An AI follow-up question helps them add what the attorneys need.",
            },
            {
              lead: "What each side sees:",
              text: "the person gets a neutral confirmation email that says their message will be reviewed. The attorneys get an email summary, and a dashboard where they can search, sort and mark each inquiry as new, reviewed, contacted, referred out or declined.",
            },
          ],
          // TODO: Add screenshots here. Put the files in /public/projects/ and set
          // src, alt, width and height on each. Nothing shows on the page until a
          // screenshot has a src. FAKE SAMPLE DATA ONLY: never show a real client,
          // inquiry, name, email or phone number.
          screenshots: [
            { label: "Intake form" }, // TODO: src: "/projects/law-firm-intake-form.png"
            { label: "Attorney dashboard" }, // TODO: src: "/projects/law-firm-intake-dashboard.png"
          ],
        },
        {
          heading: "What changed after feedback",
          body: "In two demos with the attorneys, we reworded questions to be plainer, cut questions they said weren't needed, and removed a heading that was only for internal use. They also asked for a way to see which attorney reviewed each inquiry, so I built \"Seen by\" tracking.",
        },
        {
          heading: "Where it stands",
          body: "The attorneys are testing the demo before it goes live. Next step is going live and comparing screening time before and after.",
        },
      ],
    },
    tech: {
      stack: [
        "TypeScript",
        "Cloudflare Workers",
        "Cloudflare D1",
        "Turnstile",
        "Cloudflare Access",
        "Resend",
      ],
      why: "TypeScript adds type checking to JavaScript, which catches data mistakes before the code runs. That matters when handling confidential client inquiries. Cloudflare kept the app simple, low-cost and secure by default: Turnstile blocks bots, Workers validate every submission on the server, D1 stores inquiries before any email is sent so nothing gets lost, and Cloudflare Access limits the dashboard to the firm's attorneys.",
      part: "Co-developed with a technical partner. I built status history, \"Seen by\" tracking, comments, settings, and the email layout and privacy review.",
      note: "Only attorneys can sign in to the dashboard.",
    },
  },
  {
    // Never name the client (she asked, Dec 2026): he is anonymous everywhere.
    slug: "daily-cash-agent",
    role: "Client project",
    stat: "Replaces checking 6 different bank accounts by hand.",
    mapTags: ["AI Agent", "Plaid", "Fintech"],
    media: "daily-cash-agent",
    title: "Daily Cash Agent",
    italic: "Cash",
    tags: ["AI Agent", "Plaid", "Fintech"],
    status: "Shipped",
    meta: "2026 · Client project",
    tldr: "One morning message replaces checking 6 different bank accounts by hand.",
    lines: [
      {
        label: "Problem",
        text: "A founder checked 6 different bank accounts by hand every morning to get one number.",
      },
      {
        label: "What I learned",
        text: "He didn't want a dashboard. He wanted the answer pushed to him.",
      },
      {
        label: "What I decided",
        text: "One Telegram message (balance, pending charges, net cash) instead of an app.",
      },
      {
        label: "Result",
        text: "Runs unattended every morning. The client still uses it and recommends it.",
      },
    ],
    visual: "cash-card",
    tech: {
      stack: [
        "JavaScript (Node.js)",
        "Plaid API",
        "Google Sheets API",
        "Telegram Bot API",
        "GitHub Actions",
        "Google Cloud Scheduler",
      ],
      why: "The bot's job is mostly talking to other services: pulling bank data from Plaid, reading bills from a Google Sheet, and sending a Telegram message. Node.js handles that kind of work well, because it can wait on several API calls at once, and each of these services has solid Node libraries. The daily job runs on GitHub Actions, triggered by Google Cloud Scheduler so the report arrives on time every morning, even across daylight saving changes. AI puts the report in the right format for Telegram, but there's no AI in the calculations, on purpose: financial numbers need to be exact and repeatable.",
      part: "Built with a collaborator. I focused on the secure bank connection, transaction syncing, scheduling, and quarterly tax reconciliation.",
    },
  },
  {
    slug: "babson-ai-hackathon",
    role: "The Generator, Babson's AI Lab",
    stat: "3 sponsors, 500+ students, 50 schools",
    mapTags: ["Partnerships", "Community"],
    media: "babson-ai-hackathon",
    title: "Babson's Largest AI Hackathon",
    italic: "Hackathon",
    tags: ["Partnerships", "Community"],
    status: "Shipped",
    meta: "2025 · The Generator, Babson's AI Lab",
    tldr: "Warm intros landed Anthropic, GitHub, and Cursor; school outreach brought 500+ students from 50 schools.",
    lines: [
      {
        label: "Problem",
        text: "The Generator needed industry weight behind its flagship build event.",
      },
      {
        label: "Approach",
        text: "Warm intro outreach to land sponsors, plus direct outreach to schools around Boston.",
      },
      {
        label: "Result",
        text: "3 sponsors (Anthropic, GitHub, and Cursor) and 500+ students from 50 schools at a full-day AI hackathon.",
      },
    ],
    image: media["babson-ai-hackathon"],
  },
  {
    slug: "small-business-ai-bootcamp",
    role: "Student Lead",
    stat: "80+ small business owners advised",
    mapTags: ["AI Consulting", "API Keys", "MCPs"],
    media: "small-business-ai-bootcamp",
    title: "Small Business AI Bootcamp (G1000 Program)",
    italic: "Bootcamp",
    tags: ["AI Consulting", "API Keys", "MCPs"],
    status: "Ongoing",
    meta: "Student Lead · AI & Small Business Bootcamp (G1000 Program)",
    tldr: "Putting AI into the daily operations of 80+ small businesses.",
    lines: [
      {
        label: "Problem",
        text: "Owners with real operational problems and no way into AI tooling.",
      },
      {
        label: "What I did",
        text: "Live demos, API key setup, and MCP integrations, from automating customer responses to marketing workflows.",
      },
      {
        label: "Result",
        text: "80+ small business owners advised on putting AI into daily operations.",
      },
    ],
  },
  {
    // Name from the game's own title screen. No role given yet.
    slug: "squishy-shop",
    title: "Squishy Shop",
    italic: "Squishy",
    stat: "Hand-tracked wax squishy game using MediaPipe per-finger gestures",
    mapTags: ["MediaPipe", "WebGL", "Web Audio"],
    media: "squishy-shop",
    tags: [],
    lines: [],
  },
  {
    slug: "newsletter-research-agent",
    title: "AI Newsletter Research Agent",
    italic: "Newsletter",
    stat: "Cut newsletter prep from about 2 hours to about 30 minutes.",
    mapTags: ["Python", "Search API", "LLM"],
    media: "newsletter-research-agent",
    tags: [],
    lines: [],
    tech: {
      stack: ["Python", "Search API", "LLM"],
      why: "This project is all data and AI: searching for recent news, parsing results, filtering trusted sources, and summarizing with an LLM. Python is the standard for that work. It takes only a few lines to call APIs and handle the results, and it's easy to adjust as the workflow changes.",
    },
  },
  {
    slug: "expense-tracking-api",
    title: "Expense Tracking API",
    italic: "Expense",
    role: "Learning project",
    stat: "Create, list and filter expenses, with input validation and automated tests.",
    mapTags: ["Java 21", "Spring Boot", "JUnit"],
    media: "expense-tracking-api",
    tags: [],
    lines: [],
    tech: {
      stack: ["Java 21", "Spring Boot", "Spring Data JPA", "H2", "JUnit/MockMvc"],
      why: "I built this to learn how structured backend systems work. Java's static typing and Spring Boot's layered design (controller, repository, database) make the architecture clear and easy to test. It takes more setup than Python, but it's what many companies use for long-lived backend systems.",
    },
  },
];

/** Everything shown on the site, in map order. */
export const projects = allProjects.filter((p) => !p.hidden);

/**
 * Every project on the map has a page, so every card links. Pages show only
 * what exists: projects without lines or a writeup get their card's role,
 * line, tags and picture, nothing more.
 */
export const caseStudies = projects;

export function hasCaseStudy(p: Project) {
  return caseStudies.includes(p);
}

export function getProject(slug: string) {
  return caseStudies.find((p) => p.slug === slug);
}
