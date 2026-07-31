import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/providers";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { LoadingScreen } from "@/components/ui/loading-screen";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { Navigation } from "@/components/layout/navigation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sunil — Becoming IRONMAN",
  description:
    "One man. Three disciplines. One finish line. Follow the journey from zero to IRONMAN 70.3 Goa — January 18, 2026.",
  keywords: ["ironman", "triathlon", "goa", "training", "endurance", "journey"],
  openGraph: {
    title: "Sunil — Becoming IRONMAN",
    description: "Follow the journey from zero to IRONMAN 70.3 Goa.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-[#080808] text-white antialiased overflow-x-hidden">
        <Providers>
          <LoadingScreen />
          <CustomCursor />
          <ScrollProgress />
          <Navigation />
          {children}
        </Providers>
      </body>
    </html>
  );
}
