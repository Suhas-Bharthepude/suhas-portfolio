import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "800"],
  variable: "--font-mono",
  display: "swap",
});

// Sans for long-form reading only (publication and project summaries, via
// font-sans); mono stays the site's default voice.
const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = "https://suhasbharthepude.vercel.app";
const DESCRIPTION =
  "Suhas Bharthepude, Computer Science and Business student at Northeastern building AI and full-stack systems. Incoming AI Procurement Intern at Elevance Health, open to fall 2027 co-ops.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Suhas Bharthepude",
    template: "%s · Suhas Bharthepude",
  },
  description: DESCRIPTION,
  keywords: [
    "Suhas Bharthepude",
    "Northeastern University",
    "machine learning",
    "ML research",
    "full-stack engineer",
    "software engineering co-op",
    "computer science",
    "medical image segmentation",
    "active learning",
  ],
  authors: [{ name: "Suhas Bharthepude", url: SITE_URL }],
  creator: "Suhas Bharthepude",
  // og:image and twitter:image are supplied automatically by the
  // app/opengraph-image.tsx and app/twitter-image.tsx file conventions.
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Suhas Bharthepude",
    title: "Suhas Bharthepude",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Suhas Bharthepude",
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${mono.variable} ${sans.variable}`}>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}