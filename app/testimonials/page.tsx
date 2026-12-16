import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/nav";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { ContactSection } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Testimonials | Elizabeth Tran",
  description: "What a client and a student say about working with Elizabeth Tran.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <>
      <Nav />
      <main id="main" className="bg-paper pt-32 md:pt-40">
        <div className="shell">
          <Link href="/" className="label text-muted transition-colors duration-300 hover:text-ink">
            ← Home
          </Link>
        </div>
        <TestimonialsSection />
        <ContactSection />
      </main>
    </>
  );
}
