import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { profile } from "@/data/profile";
import Nav from "@/components/layout/Nav";
import Cursor from "@/components/layout/Cursor";
import ScrollProgress from "@/components/layout/ScrollProgress";
import MotionProvider from "@/components/layout/MotionProvider";

const title = `${profile.name} — Software Engineer`;
const description =
  "Software engineer building across mobile, web and backend. Android engineer at Flipkart (58M+ users). Projects: PayNexus, MyRead.com, Weather Forecast App.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s · ${profile.name}` },
  description,
  keywords: [
    "Prajavi Sharma",
    "Software Engineer",
    "Full Stack Developer",
    "Android Developer",
    "Kotlin",
    "React",
    "Node.js",
    "Flipkart",
    "Bengaluru",
  ],
  authors: [{ name: profile.name, url: profile.linkedin }],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    type: "website",
    url: "/",
    siteName: profile.name,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0d",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  worksFor: { "@type": "Organization", name: "Flipkart" },
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
  alumniOf: "SRM Institute of Science and Technology",
  email: `mailto:${profile.email}`,
  sameAs: [profile.linkedin, profile.github, profile.leetcode],
  knowsAbout: ["Android", "Kotlin", "React", "Node.js", "PostgreSQL", "Redis"],
};

// Restores the saved accent colour before first paint to avoid a flash.
const accentScript = `try{var a=localStorage.getItem('accent');if(a)document.documentElement.setAttribute('data-accent',a)}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: accentScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <MotionProvider>
          <ScrollProgress />
          <Cursor />
          <Nav />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
