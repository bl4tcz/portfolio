import type React from "react";
import type { Metadata } from "next";
import { DM_Sans, Geist_Mono, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";

import { Navigation } from "@/components/navigation";
import { getDictionary, isLocale, locales, type Locale } from "@/lib/i18n";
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

const TITLE = "Bryant Caballero | Senior Full Stack Developer (React, Node.js, TypeScript)";

const SKILLS = [
  "React",
  "React.js",
  "ReactJS",
  "Next.js",
  "React Native",
  "Expo",
  "Node.js",
  "NodeJS",
  "Express.js",
  "TypeScript",
  "JavaScript",
  "PostgreSQL",
  "Redis",
  "tRPC",
  "REST API",
  "Google Cloud Platform (GCP)",
  "AWS",
  "Docker",
  "CI/CD",
  "GitHub Actions",
  "Vitest",
  "Playwright",
  "RBAC",
  "OAuth 2.0",
  "JWT",
  "OWASP Top 10",
  "Generative AI",
  "LLM",
  "OpenAI",
  "Anthropic Claude",
  "Stripe",
];

const KEYWORDS = [
  "Bryant Caballero",
  "Senior Full Stack Developer",
  "Full Stack Developer",
  "Full Stack Engineer",
  "Software Engineer",
  "Desarrollador Full Stack",
  "Remote",
  "Latin America",
  ...SKILLS,
];

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Bryant Caballero",
  jobTitle: "Senior Full Stack Developer",
  url: SITE_URL,
  image: `${SITE_URL}/images/profile.jpg`,
  email: "mailto:brayanmc.contacto@gmail.com",
  address: { "@type": "PostalAddress", addressCountry: "VE" },
  knowsLanguage: ["en", "es"],
  knowsAbout: SKILLS,
  sameAs: [
    "https://www.linkedin.com/in/bryantdev/",
    "https://github.com/eynort",
  ],
};

interface ILangParams {
  params: Promise<{ lang: string }>;
}

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: ILangParams): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const dictionary = getDictionary(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: TITLE,
      template: "%s — Bryant Caballero",
    },
    description: dictionary.siteDescription,
    keywords: KEYWORDS,
    authors: [{ name: "Bryant Caballero", url: SITE_URL }],
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", es: "/es" },
    },
    openGraph: {
      type: "website",
      url: `${SITE_URL}/${locale}`,
      title: TITLE,
      description: dictionary.siteDescription,
      siteName: "Bryant Caballero",
      locale: locale === "es" ? "es_419" : "en_US",
      images: [{ url: "/images/profile.jpg", alt: "Bryant Caballero" }],
    },
    twitter: {
      card: "summary",
      title: TITLE,
      description: dictionary.siteDescription,
      images: ["/images/profile.jpg"],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
