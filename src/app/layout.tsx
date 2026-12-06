import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Solomon Kimani Kamau (@Solokim06) | Junior Full-Stack Developer & AI Data Reviewer",
  description:
    "Hybrid Engineering OS portfolio of Solomon Kimani Kamau — Junior Full-Stack Developer (Python, TypeScript, React, Next.js, FastAPI, Neo4j) and Video/Audio AI Data Reviewer.",
  openGraph: {
    title: "Solomon Kimani Kamau — SOLOMON.OS Portfolio",
    description:
      "Interactive system topologies, AI Data & Annotation workflow inspector, and printable CV Dossier.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
