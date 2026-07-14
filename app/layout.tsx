import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rawly Creatives | Premium Video Editing and Creative Content",
  description:
    "Rawly Creatives turns raw ideas into premium videos, reels, long-form edits, visuals, and campaigns for brands, creators, events, and businesses.",
  icons: {
    icon: "/assets/images/rawly-logo.png",
    shortcut: "/assets/images/rawly-logo.png",
    apple: "/assets/images/rawly-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
