import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const body = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Zetilace — From First Logic to Infinite Scale",
  description:
    "Zetilace weaves first-principles engineering into resilient software, applied AI, and scalable digital infrastructure. From first logic to infinite scale.",
  metadataBase: new URL("https://zetilace.com"),
  openGraph: {
    title: "Zetilace — From First Logic to Infinite Scale",
    description:
      "First-principles engineering for resilient software, applied AI, and scalable digital infrastructure.",
    url: "https://zetilace.com",
    siteName: "Zetilace",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zetilace — From First Logic to Infinite Scale",
    description:
      "First-principles engineering for resilient software, applied AI, and scalable digital infrastructure.",
  },
  icons: {
    icon: "/logo-light-transparent.png",
    shortcut: "/logo-light-transparent.png",
    apple: "/logo-light-transparent.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
