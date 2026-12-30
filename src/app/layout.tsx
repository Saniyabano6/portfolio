
import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-display"
});

const body = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: "Saniya Bano | AI Engineer & Developer",
  description:
    "Portfolio of Saniya Bano, an HBTU Kanpur student exploring Generative AI, machine learning, RAG applications and full-stack development.",
  keywords: [
    "Saniya Bano",
    "AI Engineer",
    "Machine Learning",
    "Generative AI",
    "RAG",
    "HBTU Kanpur",
    "Python Developer"
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
