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
  title: "Ankit Chaudhary — Senior Shopify Plus Developer & Solutions Architect",
  description:
    `Shopify Plus Developer & Solutions Architect with ${experienceYears} years & 30+ eCommerce builds for brands like Jack & Jones, Vero Moda, ONLY and Jeune Premier. Store audits, multi-store architecture, performance & technical advisory.`,
  keywords: [
    "Shopify Plus Developer",
    "Shopify Solutions Architect",
    "Shopify Functions",
    "eCommerce Technical Advisor",
    "Multi-store Architecture",
    "Core Web Vitals",
    "India",
    "Europe",
  ],
  openGraph: {
    title: "Ankit Chaudhary — Senior Shopify Plus Developer & Solutions Architect",
    description: "30+ eCommerce builds for global & Indian brands. Shopify Plus, multi-store architecture, audits & technical advisory.",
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
