export const site = {
  email: "etran2@babson.edu",
  linkedin: "https://www.linkedin.com/in/elizabeth-tran01/",
  /** Set to "/resume.pdf" once the file is in /public; every resume link is hidden until then. */
  resume: null as string | null,
};

/** Her words (Dec 2026), grammar only touched up. About card. */
export const story =
  "I'm Elizabeth Tran. I've loved building since high school, which is why I came to Babson. I would describe myself as a creative technologist, a people person, and an experimentalist.";

export const navLinks = [
  { label: "work", href: "/#work" },
  { label: "about", href: "/#about" },
  { label: "testimonials", href: "/testimonials" },
  { label: "contact", href: "/#contact" },
];

export const socialLinks = [
  { label: "LinkedIn", href: site.linkedin },
  ...(site.resume ? [{ label: "Resume (PDF)", href: site.resume }] : []),
  { label: "Email", href: `mailto:${site.email}` },
];
