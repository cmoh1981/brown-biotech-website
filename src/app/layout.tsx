import type { Metadata } from "next";
import { Exo, Roboto_Mono } from "next/font/google";
import "./globals.css";

const exo = Exo({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brown Biotech Inc. | AI-Powered Drug Discovery",
  description:
    "Brown Biotech Inc. delivers AI-driven drug discovery for small molecules and peptides. From target to lead candidate in days, not years.",
  keywords: [
    "drug discovery",
    "AI",
    "biotech",
    "peptide design",
    "small molecule",
    "ADMET",
    "computational chemistry",
  ],
  openGraph: {
    title: "Brown Biotech Inc. | AI-Powered Drug Discovery",
    description:
      "From target to lead candidate in days, not years. AI-driven drug discovery for small molecules and peptides.",
    type: "website",
    locale: "en_US",
    siteName: "Brown Biotech Inc.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${exo.variable} ${robotoMono.variable}`}>
      <body className="antialiased font-[family-name:var(--font-heading)]">
        {children}
      </body>
    </html>
  );
}
