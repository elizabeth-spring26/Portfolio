# Elizabeth Tran — Portfolio Website

Portfolio for PM, business, and marketing roles. Keep positioning **general**,
not PM-specific. Next.js 14 App Router, TypeScript, Tailwind CSS,
Framer Motion. Deployed on Vercel from `main`
(elizabeth-tran-portfolio-one.vercel.app).

## Commands

- `npm run dev` — Start dev server (port 3000)
- `npm run build` — Production build
- `npm run lint` — ESLint check

## Goal

A recruiter (PM, business, or marketing) should understand in 10 seconds that
she defines problems, talks to users, makes tradeoffs, and ships, then be able
to read case studies that prove it.

## Architecture

- `/app/page.tsx` — Home. Order: **Hero → numbers (black band) → journey book →
  Selected work → About (one compact card) → Contact**. Testimonials are **not** a home
  section (she asked, Dec 2026): they live at `/testimonials`, linked from the nav. The
  numbers are not a big proof band: `HeroStats` (`proof.tsx`) shows 3,500+ attendees led,
  2M+, $100K and 3,000+ small on a black band right under the hero, counting up on view. **No cursor trail or
  bubbles** (she removed them, Dec 2026). She also asked (Dec 2026) for
  no long scenery bands before the work, and no
  "Design themes" / colour palette section or "From the rice fields to the
  skyline" line anywhere.
- `/app/work/[slug]/page.tsx` — Case study pages, statically generated from
  `content/projects.ts`
- `/app/template.tsx` — 300ms route fade + `MotionConfig reducedMotion="user"`.
  The first paint is never faded (server HTML must not ship at opacity 0).
- `/app/globals.css` — Colour channels, hero keyframes, marquee, reduced motion
- `/content/projects.ts` — **All project copy lives here.** Case study pages
  render only the sections that have content
- `/content/site.ts` — Email, LinkedIn, resume path, availability line, nav links
- `/components/hero.tsx` — 100dvh hero (scrolling name, portrait, meta grid). The name
  runs in front of the photo's scenery but **behind her head**: a second copy of the
  portrait, masked to a hand-traced outline (`OUTLINE`), sits above the name.
- `/components/nav.tsx` — Fixed `mix-blend-difference` nav + mobile drawer
- `/components/sections/` — `proof`, `journey`, `work`, `testimonials`, `about`, `contact`
- `/public/journey/` — Higgsfield watercolors (Vietnam, Connecticut, Babson, Building,
  The city). The book tells her story in her words: "My parents came from Vietnam
  post-war." was deleted (Dec 2026); the Vietnam page reads "I'm Vietnamese-American."
  (shown outright, no hover reveal). "and from Connecticut." (continues the Vietnam page; replaced "I'm from Connecticut.", Dec 2026; book text is kept small); "I always wanted to be
  around more people building, which is why I came to Babson." (no "#1 school for
  entrepreneurship", she removed it Dec 2026; no degree line here, it is in the hero); "Now I'm building"; "Next, I want to be in the city. Which one?" Captions are upright, not italic.
  **No flip animation or autoplay** (she removed both, Dec 2026): pages change in place,
  only when the reader asks. `journey.tsx` is a picture book between the hero
  and Selected work, with no heading or section number of its own (painting left
  page, chapter right page; she asked for this, Dec 2026); `city.webp`
  is the contact backdrop, and the lantern thread ends on its painted lantern
  (anchor at 53.2% / 78.7% of the 16:9 image).
- `/components/ui/editorial.tsx` — `Emph`, `Eyebrow`, `SectionHeading`, `StatusPill`
- `/components/ui/fade-up.tsx` — Framer Motion scroll reveal (y 30→0, 0.8s, once)
- `/public/headshot.jpg` — Hero portrait (9:16 source)
- `/public/projects/buildathon.png` — Hackathon photo
- `/pic_example/` — Raw source photos

## Design system

- Colours (`:root` as RGB channels, mapped in Tailwind): `ink` #0c0c0c page,
  `surface` #141414 panels, `cream` #efeee9 text/rules/buttons, `muted` cream
  at 62%, `stroke` cream at 12%.
- **Black and white.** She rejected the green/red colour bands; every section
  is ink (About on surface). The only colour is `accent` #d4793f (muted
  orange), used **only** for button hovers and the global `:focus-visible`
  ring. Link hovers go to full cream, never orange.
- **No purple**, no gradient text, no glowing cards.
- Fonts: body/UI is `"Helvetica Neue", Helvetica, Arial` (`font-sans`); Instrument
  Serif italic (`font-display`) for **one word per heading** via `<Emph>`;
  JetBrains Mono (`font-mono`, `.label` = uppercase, `tracking-[0.2em]`, 11px)
  for eyebrows, labels and metric labels. Never Inter or Roboto.
- Hairline dividers (`border-stroke`) instead of cards. Status is an outlined
  pill (`StatusPill`), never filled.
- Header: solid `bg-ink/80 backdrop-blur-md`, 72px, hairline bottom border. Links
  sit in one row from 1100px; below 1100px everything collapses into the drawer.
- Section eyebrow: `01 / Work` with a `w-8` hairline before it.
- Width `max-w-content` (1200px), padding `px-6 md:px-10 lg:px-16` (`.shell`).
- Link hover: `opacity-60` or `text-cream`, `duration-300`.

## Hero

- One `h-[86dvh]` composition (shortened Dec 2026 so the numbers sit higher). The scrolling name reads **"Elizabeth Tran"**
  (no em dash; she dislikes it) and passes behind a **large, centred portrait
  feathered into the black** with a radial `mask-image` (she prefers this
  immersed look over a framed photo). Meta grid, rule, and footer strip sit at
  the bottom over a fade; only her darkened lower body sits behind text, and her
  face must stay clear above it at every size.
- **No Recently block** (she deleted it, Dec 2026); the notes below about Recently are
  historical.
- Meta grid: "Diversity Leadership / *Scholar* at Babson College" (she asked
  to drop "Builder" and "marketer") + "Get in touch →" mailto under it, then
  Recently (Recently only at `lg`). She deleted the credentials line and the
  What I do block (Nov 2026); don't bring them back. Toolkit was removed too.
  From `xl` the row is **framed on the photo**: a `1fr / 47vh / 1fr` grid whose
  middle track is the visible width of the feathered portrait.
  On phones the portrait is shorter and lifted (`h-[62vh] -translate-y-[18vh]`)
  and the bottom fade is taller, so her face stays clear of the text.
  Keep this text short. Recently lines are the ones she wrote (Nov 2026).
- Entrance: CSS `anim-*` classes with a `--d` delay variable. All collapse under
  `prefers-reduced-motion`, and the marquees stop.

## Work rows

- Full-width hairline rows, not a card grid: index / title + tags + status pill
  + image / labelled lines. The whole row links to `/work/[slug]`. No subtitle
  under "Selected work", no "Case study" label.
- Images are **always visible** inline (no hover previews), below the status
  pill with their own spacing.
- Daily Cash uses `<CashCard />` (`components/ui/cash-card.tsx`): a recreated
  Telegram message with clearly fake numbers ($12,480.00 / $1,215.40 /
  $11,264.60) and a visible "Sample data" tag. The same card sits in
  the client testimonial; the real screenshot is not used anywhere (Dec 2026).
- The law firm project uses `<IntakeCard />` (`components/ui/intake-card.tsx`): a
  recreated Part 2 of the intake form showing an answer and the **AI follow-up**
  question, with sample answers and a "Sample data" tag. **No client name or logo
  on the card** (she asked, Dec 2026). Never put a real inquiry or person in it.

## Testimonials

- Each card: a short pull quote (exact excerpt, ellipsis) in large italic serif,
  then the full verbatim quote below in small regular text. The Daily Cash client's pull quote:
  "an incredibly valuable tool… I would recommend her without hesitation."

## Content Rules — CRITICAL

- **This portfolio is for getting hired. Do not change content, metrics, quotes,
  the count-up, or project order/structure unless she asks for that specific
  change.** Daily Cash is not a "featured" project; all rows are equal. Design
  requests mean colours and aesthetic only.
- **Verified facts only.** Do not invent metrics, insights, decisions, results,
  attendance numbers, or case study sections. Empty is better than made up.
  Projects pending her details (add them only with real content): Roots AI,
  Moonshot, the Lexi healthcare research. The law firm project is live at `/work/law-firm-intake` with her
  exact copy (`writeup` in `projects.ts`); she has shared that link, so it must keep
  working. **Every map card links to its page** (Dec 2026); projects without a writeup
  show only their card's role, line, tags and picture. **Never name the firm**: say "a three-attorney law firm" (she
  asked, Dec 2026, replacing the earlier firm name); never name any individual person there,
  and screenshots must use fake sample data only. No "Screenshot to come"
  placeholders: she finds them unprofessional, so screenshots without a `src` are
  hidden until she supplies real ones.
- She is earning a **Bachelor of Science in Business Administration with a
  concentration in Applied AI** (Babson '28). The hero footer says
  "Business · Applied AI"; About uses the full degree. Never "Technology
  Entrepreneurship". Her client work is **not** "a business" and not "a consulting
  practice". Say she built AI workflows for two paying clients.
- **Technical detail** (she asked, Dec 2026, for more technical roles): a project's `tech`
  in `projects.ts` adds Stack / Why this stack / My part to the end of its page, in her
  words. Newsletter Research Agent and Expense Tracking API were added then, last on the map.
  Never name her Daily Cash collaborator. There, AI only formats the Telegram message, never
  the calculations. The law firm tool does not list the Claude API (she didn't really use it).
- No availability line ("Open to Summer 2027 …") anywhere. She removed it.
- She is **Partnerships Lead** at The Generator (Babson's AI lab) and Student
  Lead for the AI & Small Business Bootcamp. That bootcamp must always include
  "(G1000 Program)".
- Protected numbers (never change, never drop): **2M+** TikTok views (not 5M+),
  **$100K Solutions Supported** at AI Technology Partners (she made client
  training materials; never "Solutions Built"), **3,000+** students reached,
  **80+** businesses consulted on the bootcamp project only (she removed it from the
  proof bar, Dec 2026, and the $3,000+ revenue figure; don't bring either back),
  **3 sponsors, 500+ students, 50 schools** at the Generator hackathon (sponsors
  via warm intro outreach, schools via outreach around Boston),
  **6 different bank accounts** on the Daily Cash Agent (never "6 accounts
  unified"), **3 sponsors** (Anthropic, GitHub, Cursor).
- The hero "Recently" numbers are also correct and not a conflict: **3M+ views**
  is the total across platforms (2M+ is TikTok alone), and the lab had more
  than three sponsors, so "(Anthropic, OpenAI, Cursor, GitHub)" is accurate.
  That line reads "Running partnerships at Babson's AI Lab, The Generator
  (Anthropic, OpenAI, Cursor, GitHub)" (parentheses, no "with").
  Don't "fix" either one to match the lines above.
- **No client names anywhere** (she asked, Dec 2026). The Daily Cash Agent client is
  anonymous: no name, photo, company, or LinkedIn link. His testimonial is attributed to
  "Anonymous client / Co-founder", and the project meta reads "2026 · Client project".
- The AI Agents Course student is anonymous too (she asked, Dec 2026): "Anonymous
  student", no name, photo, or links (the course page, portfolio and repo all name him).
- Testimonial quotes are **verbatim**. Do not fix grammar, shorten, or add new
  ones. The student's "venture too" and missing terminal period are intentional.
- No "Thinking" section until a real article exists. No resume links until
  `site.resume` points at a real `/public/resume.pdf`.
- Do not include the hostess/server role at Old Street Hotpot anywhere.
  DrinkDock is always "DrinkDock (Babson FME Venture)".
- **Avoid em dashes in body copy.** Use commas, parentheses, or a second
  sentence. (The hero name marquee and page titles are display, not body copy.)
- Never copy another person's site content, branding, video, or awards.

## Craft details

- `section[id]` and `:target` carry `scroll-margin-top: 72px` for the fixed header.
- `.skip-link` targets `#main`.
- The drawer (below 1100px) sits under the header (`z-[45]` vs `z-50`) so the X
  stays visible. It locks body scroll, closes on Escape/backdrop/link, and is `inert`
  when closed.
- Proof bar count-up: server HTML ships the real numbers; the client zeroes them
  while off screen and tweens once on view.
- `themeColor` belongs on the `viewport` export, never on `metadata`.
- Verify 375px → 1920px; no horizontal scroll.
