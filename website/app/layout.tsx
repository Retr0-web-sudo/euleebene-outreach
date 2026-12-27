import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./styles/fonts.css";
import "./globals.css";
import "./styles/chrome.css";
import "./styles/home.css";
import "./styles/pages.css";
import "./styles/forms.css";
import "./styles/admin.css";
import "./styles/responsive.css";
import "./styles/rework.css";
import { LangProvider } from "@/lib/i18n";
import { CONTACT } from "@/lib/site";

/* Self-hosted brand fonts (public/fonts, see styles/fonts.css). They are
   declared here rather than via next/font so the four latin files are
   preloaded from the first byte of the document and the browser can fetch
   them in parallel with the stylesheets. */
const FONT_PRELOADS = [
  "/fonts/fraunces-latin.woff2",
  "/fonts/fraunces-latin-italic.woff2",
  "/fonts/source-sans-3-latin.woff2",
  "/fonts/source-sans-3-latin-italic.woff2",
];

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || CONTACT.siteUrl;
/*
 * Titles and descriptions are rendered by each page through <PageMeta />
 * (React 19 hoists <title> and <meta> into <head> on the server and keeps
 * them in sync with the active language). This layout only owns the fields
 * that are identical on every page, so the head never carries duplicates.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Euleebene Global Outreach",
  keywords: [
    "Euleebene Global Outreach",
    "charity foundation",
    "Hope For The Depressed Woman Projects",
    "project undertaking",
    "women in distress",
    "Lomé",
    "Togo",
    "Accra",
    "Ghana",
    "faith-inspired charity",
  ],
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Euleebene Global Outreach",
    locale: "en_GB",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Dawn over a savanna with an acacia tree silhouette and still water.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.jpg"],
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
    <html lang="en">
      <head>
        {FONT_PRELOADS.map((href) => (
          <link key={href} rel="preload" href={href} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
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
