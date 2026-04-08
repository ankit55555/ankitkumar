import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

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

export const metadata: Metadata = {
  title: "Ankit Chaudhary — Front-End Developer & Shopify Wizard",
  description:
    "I build Shopify stores that load fast, look great, and sell like crazy. Let's make something awesome.",
  keywords: [
    "Front-End Developer",
    "Shopify Plus",
    "eCommerce",
    "React",
    "Next.js",
  ],
  openGraph: {
    title: "Ankit Chaudhary — Front-End Dev & Shopify Wizard",
    description: "I build Shopify stores that load fast, look great, and sell like crazy.",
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
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
