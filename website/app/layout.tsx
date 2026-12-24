import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import "./styles/chrome.css";
import "./styles/home.css";
import "./styles/pages.css";
import "./styles/forms.css";
import "./styles/admin.css";
import "./styles/responsive.css";
import { LangProvider } from "@/lib/i18n";
import { CONTACT } from "@/lib/site";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || CONTACT.siteUrl;
const defaultTitle = "Euleebene Outreach Worldwide · Hope for the woman in distress";
const defaultDescription =
  "A faith-inspired outreach standing with women facing depression, abuse, poverty and isolation. Home of Hope For The Depressed Woman Projects and its Lomé pilot.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s · Euleebene Outreach Worldwide",
  },
  description: defaultDescription,
  applicationName: "Euleebene Outreach Worldwide",
  keywords: [
    "Euleebene Outreach Worldwide",
    "Hope For The Depressed Woman Projects",
    "women in distress",
    "Lomé",
    "Togo",
    "faith-inspired outreach",
  ],
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Euleebene Outreach Worldwide",
    title: defaultTitle,
    description: defaultDescription,
    locale: "en_GB",
    images: [
      {
        url: "/images/hero-portrait.jpg",
        width: 1280,
        height: 1600,
        alt: "Portrait of a young woman in warm light.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/images/hero-portrait.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#150B11",
};

const revealScript = `try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('reveal-ready')}}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${sourceSans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
      </head>
      <body id="top">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
