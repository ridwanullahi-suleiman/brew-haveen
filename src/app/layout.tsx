
import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brew Haveen | More Than Coffee. An Experience.",
  description:
    "Explore Brew Haveen, a premium coffee shop website concept celebrating thoughtfully crafted coffee, beautiful flavours and memorable moments.",

  applicationName: "Brew Haveen",

  keywords: [
    "Brew Haveen",
    "coffee shop concept",
    "specialty coffee",
    "premium coffee experience",
    "coffee culture",
    "coffee menu",
  ],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Brew Haveen | More Than Coffee. An Experience.",
    description:
      "Discover a coffee experience inspired by craftsmanship, beautiful flavours and meaningful moments.",
    siteName: "Brew Haveen",
    locale: "en_NG",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Brew Haveen | More Than Coffee. An Experience.",
    description:
      "Thoughtfully crafted coffee. Beautiful moments. A different kind of coffee experience.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${dmSans.variable}`}>
        {children}
      </body>
    </html>
  );
}
