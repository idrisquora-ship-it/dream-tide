import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Syne } from "next/font/google";
import { AIGlobal } from "@/components/ai/AIGlobal";
import { Footer } from "@/components/layout/Footer";
import { LivingBackground } from "@/components/background/LivingBackground";
import { Navigation } from "@/components/layout/Navigation";
import { PageTransition } from "@/components/layout/PageTransition";
import { Providers } from "./providers";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Dreamtide — Full Stack Developer",
    template: "%s | Dreamtide",
  },
  description:
    "An immersive digital universe portfolio by Dreamtide — Full Stack Developer specializing in AI, WebGL, and cinematic web experiences.",
  keywords: [
    "Dreamtide",
    "Full Stack Developer",
    "AI",
    "WebGL",
    "Three.js",
    "Next.js",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${syne.variable} ${inter.variable} ${jetbrainsMono.variable} min-h-screen bg-void text-text-primary antialiased`}
      >
        <Providers>
          <LivingBackground />
          <Navigation />
          <main className="relative z-10 pt-20">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <AIGlobal />
        </Providers>
      </body>
    </html>
  );
}
