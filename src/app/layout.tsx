import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource-variable/instrument-sans/index.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shopi5 — Five picks. One brilliant price. Launching soon.",
  description:
    "Shopi5 turns four must-have finds and one bonus surprise into one curated combo, with secure checkout, doorstep delivery across India and a digital ticket in your wallet. Coming soon to iOS and Android.",
  applicationName: "Shopi5",
  keywords: [
    "Shopi5",
    "combo commerce",
    "curated combos",
    "shopping app India",
    "digital ticket",
    "launching soon",
  ],
  openGraph: {
    title: "Shopi5 — Five picks. One brilliant price.",
    description:
      "Four must-have finds plus one bonus surprise in every combo. A new way to shop is launching soon on iOS and Android.",
    type: "website",
    locale: "en_IN",
    siteName: "Shopi5",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopi5 — Five picks. One brilliant price.",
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
