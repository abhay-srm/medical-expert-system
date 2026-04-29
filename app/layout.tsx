import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MedExpert — AI Rule-Based Expert System",
  description:
    "An interactive rule-based medical expert system that diagnoses possible diseases using a knowledge base and inference engine. Built for academic demonstration of classical AI.",
  keywords: [
    "expert system",
    "medical diagnosis",
    "AI",
    "knowledge base",
    "inference engine",
  ],
  authors: [{ name: "MedExpert" }],
  openGraph: {
    title: "MedExpert — Medical Expert System",
    description:
      "Rule-based medical expert system demonstrating classical AI concepts: knowledge base, inference engine, and explanation facility.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
