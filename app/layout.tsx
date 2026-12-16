import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { WatercolorDefs } from "@/components/scenery/watercolor";
import { CursorTrail } from "@/components/ui/cursor-trail";

// Jost (variable, latin) self-hosted: fetching it from Google failed on Vercel builds.
const jost = localFont({
  src: "./fonts/jost-latin.woff2",
  weight: "300 500",
  variable: "--font-heading",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-mono",
  display: "swap",
});

const description =
  "Elizabeth Tran studies Business Administration and Applied AI at Babson College and turns messy user problems into shipped AI products.";

export const metadata: Metadata = {
  metadataBase: new URL("https://elizabeth-tran-portfolio-one.vercel.app"),
  title: "Elizabeth Tran",
  description,
  authors: [{ name: "Elizabeth Tran" }],
  openGraph: {
    title: "Elizabeth Tran",
    description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elizabeth Tran",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#f2ecdf",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jost.variable} ${jetbrainsMono.variable}`}>
      <body>
        <WatercolorDefs />
        <a
          href="#main"
          className="skip-link rounded-full bg-ink px-4 py-2 label text-paper focus-visible:outline-none"
        >
          Skip to content
        </a>
        {children}
        <CursorTrail />
      </body>
    </html>
  );
}
