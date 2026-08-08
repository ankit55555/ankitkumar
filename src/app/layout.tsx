import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { getExperienceYearsLabel } from "@/lib/experience";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const experienceYears = getExperienceYearsLabel();

export const metadata: Metadata = {
  title: "Ankit Chaudhary — Full Stack Developer & Shopify Plus Expert",
  description:
    `Full Stack Developer with ${experienceYears} years & 30+ eCommerce projects across India, Europe & worldwide. I take businesses from offline to fully online — Shopify Plus, React, Next.js.`,
  keywords: [
    "Full Stack Developer",
    "Shopify Plus",
    "eCommerce",
    "React",
    "Next.js",
    "Offline to Online",
    "India",
    "Europe",
  ],
  openGraph: {
    title: "Ankit Chaudhary — Full Stack Developer & Shopify Plus Expert",
    description: "30+ eCommerce projects across India, Europe & worldwide. Offline → fully online.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
