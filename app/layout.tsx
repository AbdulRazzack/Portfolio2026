import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abdul Razzack Mohammed — AI & ML Portfolio",
  description: "AI & Machine Learning graduate specialising in LLM fine-tuning, computer vision, and multi-agent systems. Open to graduate and junior roles.",
  openGraph: {
    title: "Abdul Razzack Mohammed — AI & ML Portfolio",
    description: "AI & Machine Learning graduate specialising in LLM fine-tuning, computer vision, and multi-agent systems. Open to graduate and junior roles.",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary",
    title: "Abdul Razzack Mohammed — AI & ML Portfolio",
    description: "AI & Machine Learning graduate specialising in LLM fine-tuning, computer vision, and multi-agent systems. Open to graduate and junior roles.",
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
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="bg-[#0a0a0a] text-[#f5f5f5] min-h-screen">{children}</body>
    </html>
  );
}
