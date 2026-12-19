import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource-variable/instrument-sans/index.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShopiFive — Five picks. One brilliant combo price. Launching soon.",
  description:
    "ShopiFive turns four must-have finds and one bonus surprise into one curated combo — GST and delivery charges shown upfront, doorstep delivery across India and a digital ticket in your wallet. Coming soon to iOS and Android.",
  applicationName: "ShopiFive",
  keywords: [
    "ShopiFive",
    "combo commerce",
    "curated combos",
    "shopping app India",
    "digital ticket",
    "launching soon",
  ],
  openGraph: {
    title: "ShopiFive — Five picks. One brilliant combo price.",
    description:
      "Four must-have finds plus one bonus surprise in every combo. A new way to shop is launching soon on iOS and Android.",
    type: "website",
    locale: "en_IN",
    siteName: "ShopiFive",
  },
  twitter: {
    card: "summary_large_image",
    title: "ShopiFive — Five picks. One brilliant combo price.",
    description:
      "Four must-have finds plus one bonus surprise in every combo. Launching soon on iOS and Android.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0b0c",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
