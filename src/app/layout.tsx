import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { GlassFilter } from "@/components/ui/liquid-glass";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Prakhar Pathak – AI/ML Engineer",
  description:
    "Portfolio of Prakhar Pathak – Associate Consultant at IQVIA, AI/ML engineer with expertise in data pipelines, NLP, and life sciences analytics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-black">
        <GlassFilter />
        <Navigation />
        {children}
      </body>
    </html>
  );
}
