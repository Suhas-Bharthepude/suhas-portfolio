import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  // Update this to your real domain once you deploy
  metadataBase: new URL("https://suhas-portfolio.vercel.app"),
  title: "Suhas Bharthepude",
  description:
    "Suhas Bharthepude is a Computer Science and Business Administration student at Northeastern University building machine learning and full-stack systems.",
  openGraph: {
    title: "Suhas Bharthepude",
    description:
      "Computer Science and Business Administration at Northeastern. Machine learning research and full-stack engineering.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}