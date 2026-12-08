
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

const siteUrl = "https://brew-haveen-ejto.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Brew Haveen | More Than Coffee. An Experience.",
    template: "%s | Brew Haveen",
  },

  description:
    "Discover Brew Haveen, a premium coffee shop website concept celebrating thoughtfully crafted coffee, beautiful flavours and memorable moments.",

  applicationName: "Brew Haveen",

  category: "food and drink",

  keywords: [
    "Brew Haveen",
    "coffee shop",
    "specialty coffee",
    "premium coffee experience",
    "coffee culture",
    "coffee menu",
    "coffee shop website",
  ],

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title: "Brew Haveen | More Than Coffee. An Experience.",
    description:
      "Discover a coffee experience inspired by craftsmanship, beautiful flavours and meaningful moments.",
    url: siteUrl,
    siteName: "Brew Haveen",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: "Brew Haveen — More Than Coffee. An Experience.",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Brew Haveen | More Than Coffee. An Experience.",
    description:
      "Thoughtfully crafted coffee. Beautiful moments. A different kind of coffee experience.",
    images: ["/brand/og-image.png"],
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-NG">
      <body className={`${playfair.variable} ${dmSans.variable}`}>
        {children}
      </body>
    </html>
  );
}
