import type { Metadata } from "next";
import { Playfair_Display, Urbanist, Inter, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GrainOverlay } from "@/components/effects/GrainOverlay";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScroll } from "@/components/effects/SmoothScroll";
import { AnimationGate } from "@/components/effects/AnimationGate";
import { RevealOnce } from "@/components/effects/RevealOnce";
import { JsonLd } from "@/components/seo/JsonLd";
import { SeoDiffOverlay } from "@/components/dev/SeoDiffOverlay";
import { organizationLd, websiteLd } from "@/lib/seo";
import Script from "next/script";

// Google Analytics ID (GTM-XXXXXXX container or G-XXXXXXXXXX measurement ID), set in Vercel; nothing loads without it
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

// Site-wide heading font (23 Nov 2026 trial; was Playfair Display, set in --font-heading in globals.css)
const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  display: "swap",
});

// Playfair stays only for the few channel-page bits that name it directly; not preloaded, so other pages never fetch it
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Fonts used by the ported channel pages (e.g. TeqDots)
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
  preload: false, // only the channel pages use it
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
  preload: false, // decorative handwriting only
});

const SITE_TITLE = "Caimue | Tamil and Malayalam Micro-Series and Short Films";
const SITE_DESCRIPTION = "Caimue is a digital entertainment company making micro-series, short films and feature films in Tamil and Malayalam, and story-led video for brands.";
const SHARE_IMAGE = { url: "/og/home.jpg", width: 1200, height: 630, alt: "Caimue: Tamil and Malayalam micro-series, short films and originals" };

export const metadata: Metadata = {
  metadataBase: new URL("https://www.caimue.com"),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: ["Tamil micro-series", "Malayalam micro-series", "Tamil short films", "Malayalam short films", "digital entertainment", "brand micro-series", "Ennitto", "Ennamo", "TeqDots"],
  authors: [{ name: "Caimue" }],
  creator: "Caimue",
  publisher: "Caimue Inc.",
  applicationName: "Caimue",
  category: "entertainment",
  // Google Search Console ownership check (the HTML tag method); keep it, or the site stops being verified
  verification: { google: "0345RSreuQD4nbwMItblQCm9Ze3zJdsGJNh93q3B8TQ" },
  // every page may be indexed, with large image previews and full snippets for search and answer engines;
  // pages that must stay out (the design lab) set their own robots
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    type: "website",
    locale: "en_US",
    siteName: "Caimue",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SHARE_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${urbanist.variable} ${playfair.variable} ${inter.variable} ${jakarta.variable} ${caveat.variable}`} suppressHydrationWarning>
      <body className="antialiased">
        {/* who Caimue is, for search and answer engines (schema.org; lib/seo.ts) */}
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <ThemeProvider>
          <SmoothScroll />
          <AnimationGate />
          <RevealOnce />
          <GrainOverlay />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
        {/* SEO copy review (15 Dec): outlines changed text, hover shows the old copy; only on dev.caimue.com and local dev */}
        <SeoDiffOverlay />
        {/* Google Analytics 4 (9 Dec 2026): off until NEXT_PUBLIC_GA_ID is set (Vercel > Settings > Environment Variables).
            Loaded after the page has finished loading, so it never slows the first view */}
        {GA_ID && (
          <>
            {/* Google gives either a tag container ID (GTM-…, loads gtm.js and holds its own config) or a measurement ID (G-…) */}
            <Script src={GA_ID.startsWith("GTM-") ? `https://www.googletagmanager.com/gtm.js?id=${GA_ID}` : `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
            <Script id="ga4" strategy="lazyOnload">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());${GA_ID.startsWith("GTM-") ? "" : `gtag('config','${GA_ID}');`}`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
