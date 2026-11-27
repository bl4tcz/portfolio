import type React from "react";
import type { Metadata } from "next";
import { DM_Sans, Geist_Mono, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";

import { Navigation } from "@/components/navigation";
import { getDictionary, isLocale, locales, type Locale } from "@/lib/i18n";
import { KNOWS_ABOUT, OG_IMAGE, PERSON_NAME, getSeoCopy, pageUrl } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

import "../globals.css";

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

interface ILangParams {
  params: Promise<{ lang: string }>;
}

// Only /en and /es exist; anything else (e.g. /llms.txt) must not be captured as a locale.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: ILangParams): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";

  const seo = getSeoCopy(locale);
  const ogImage = { ...OG_IMAGE, alt: `${PERSON_NAME}, ${seo.jobTitle}` };

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: seo.title, template: `%s | ${PERSON_NAME}` },
    description: seo.description,
    keywords: [PERSON_NAME, seo.jobTitle, "Full Stack Developer", "Software Engineer", ...KNOWS_ABOUT],
    authors: [{ name: PERSON_NAME, url: SITE_URL }],
    creator: PERSON_NAME,
    alternates: {
      canonical: pageUrl(locale),
      languages: { en: pageUrl("en"), es: pageUrl("es"), "x-default": pageUrl("en") },
      // Markdown profile for LLM crawlers (llms.txt convention).
      types: { "text/markdown": `${SITE_URL}/llms.txt` },
    },
    // Google Search Console ownership (URL-prefix property https://dev.criollolabs.com/).
    verification: { google: "a2MCdCYaKOs4Z6t5ZR4bPrB49Pu72PJ3DO-PV7x8ZC8" },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "profile",
      firstName: "Bryant",
      lastName: "Caballero",
      url: pageUrl(locale),
      title: seo.title,
      description: seo.description,
      siteName: PERSON_NAME,
      locale: seo.ogLocale,
      alternateLocale: locale === "es" ? ["en_US"] : ["es_419"],
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [ogImage],
    },
    icons: {
      icon: [
        {
          url: "/icon-light-32x32.png",
          media: "(prefers-color-scheme: light)",
        },
        {
          url: "/icon-dark-32x32.png",
          media: "(prefers-color-scheme: dark)",
        },
        {
          url: "/icon.svg",
          type: "image/svg+xml",
        },
      ],
      apple: "/apple-icon.png",
    },
  };
}

interface IRootLayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export default async function RootLayout({
  children,
  params,
}: IRootLayoutProps) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dictionary = getDictionary(lang);

  return (
    <html lang={lang}>
      <body
        className={`${geistMono.variable} ${inter.variable} ${dmSans.variable}`}
      >
        <Navigation
            lang={lang}
            labels={dictionary.nav}
            cvHref={dictionary.hero.cvHref}
          />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
