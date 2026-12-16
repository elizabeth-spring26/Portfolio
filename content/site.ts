export const site = {
  email: "etran2@babson.edu",
  linkedin: "https://www.linkedin.com/in/elizabeth-tran01/",
  /** Set to "/resume.pdf" once the file is in /public; every resume link is hidden until then. */
  resume: null as string | null,
};

/** Her words, verbatim. Hero and About. */
export const story =
  "I'm Elizabeth Tran: a people person, AI native, and experimentalist. My parents grew up in Vietnam, I grew up in Connecticut, and now I'm at Babson building with AI, with my eyes on the city.";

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
