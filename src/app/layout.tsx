import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Motion } from "@/components/Motion";
import { LINKS } from "@/content";
import "./globals.css";

// Schibsted Grotesk (SIL Open Font License, see fonts/OFL.txt), bundled so the build needs no network.
const schibsted = localFont({
  variable: "--font-schibsted",
  src: [
    { path: "./fonts/schibsted-grotesk-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/schibsted-grotesk-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/schibsted-grotesk-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  display: "swap",
});

const URL_ = "https://iliasjf.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(URL_),
  title: "Ilias Jafaoui · Developer for retail and the web",
  description: "Developer building point-of-sale and store software, booking apps and online shops, in Python, React, Next.js and TypeScript. Works in retail, based in Morocco, open to remote work.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "profile",
    url: URL_,
    title: "Ilias Jafaoui · Developer for retail and the web",
    description: "Point-of-sale and store software, booking apps and online shops. Open to remote work.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Ilias Jafaoui, developer for retail and the web" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

// Who this is, for search engines.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ilias Jafaoui",
  jobTitle: "Software developer",
  url: URL_,
  address: { "@type": "PostalAddress", addressLocality: "Ben Slimane", addressCountry: "MA" },
  email: `mailto:${LINKS.email}`,
  sameAs: [LINKS.linkedin, LINKS.github],
  knowsAbout: ["Point-of-sale software", "Python", "PySide6", "React", "Next.js", "TypeScript", "Web accessibility"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={schibsted.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        {children}
        <Motion />
      </body>
    </html>
  );
}
