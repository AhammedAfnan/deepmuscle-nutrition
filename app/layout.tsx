
import type { Metadata } from "next";
import {
  Barlow_Condensed,
  Space_Grotesk,
  IBM_Plex_Mono,
} from "next/font/google";

import SmoothScroll from "@/components/providers/SmoothScroll";
import "./globals.css";

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-barlow",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Deepmuscle Nutrition — Strength Refined by Silence",
  description:
    "Discover Deepmuscle Nutrition. Purpose-driven sports nutrition for strength, performance and consistent progress.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${barlow.variable} ${spaceGrotesk.variable} ${ibmMono.variable} antialiased`}
      >
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
