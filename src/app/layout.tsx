import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Instrument_Serif } from "next/font/google";
import { defaultSettings } from "@/lib/site";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], display: "swap" });
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: "italic", // only the italic accent style is used
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://advolvmedia.online";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  other: {
    "business-profile-verification": "xGE2ysyiqbd4HEHRvat0AEp5otVauvrgAzuUhRd6CQc",
  },
  title: {
    default: "Advolv Media | Digital Marketing Agency: Meta Ads, Social Media & Websites",
    template: "%s | Advolv Media",
  },
  description:
    "Advolv Media helps businesses generate qualified leads with Meta advertising, social media marketing, ChatGPT business listing & ads, and website development. Ads that evolve as you grow.",
  applicationName: defaultSettings.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: defaultSettings.name,
    locale: "en_IN",
    title: "Advolv Media | Ads that evolve as you grow",
    description:
      "Performance marketing, social media and AI-powered visibility for growing businesses. 100+ clients served.",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f6f3fb",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${geist.variable} ${bricolage.variable} ${instrument.variable}`}>
      <body className="min-h-dvh">
        <div aria-hidden className="scroll-progress" />
        {children}
      </body>
    </html>
  );
}
