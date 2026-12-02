import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { getExperienceYearsLabel } from "@/lib/experience";
import {
  GITHUB_URL,
  JOB_TITLE,
  LINKEDIN_URL,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";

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

const description = `Lead Developer & Shopify Plus Solutions Architect with ${experienceYears} years and 30+ eCommerce builds for brands like Jack & Jones, Vero Moda, ONLY and Jeune Premier. Multi-store architecture, Shopify Functions, performance audits & technical advisory.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description,
  alternates: { canonical: "/" },
  keywords: [
    "Shopify Plus Developer",
    "Shopify Solutions Architect",
    "Shopify Functions",
    "Checkout UI Extensions",
    "Shopify Markets",
    "eCommerce Technical Advisor",
    "Multi-store Architecture",
    "Core Web Vitals",
    "India",
    "Europe",
  ],
  openGraph: {
    title: SITE_TITLE,
    description:
      "30+ eCommerce builds for global & Indian brands. Shopify Plus, multi-store architecture, audits & technical advisory.",
    url: "/",
    siteName: SITE_NAME,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description:
      "30+ eCommerce builds for global & Indian brands. Shopify Plus, multi-store architecture, audits & technical advisory.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  jobTitle: JOB_TITLE,
  worksFor: { "@type": "Organization", name: "Tenovia" },
  address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
  sameAs: [LINKEDIN_URL, GITHUB_URL],
  knowsAbout: [
    "Shopify Plus",
    "Shopify Functions",
    "Checkout UI Extensions",
    "Shopify Markets",
    "Liquid",
    "React",
    "Node.js",
    "Core Web Vitals",
    "Technical SEO",
    "Solution Architecture",
  ],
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
      <body className="min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
