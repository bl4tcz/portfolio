import type { MetadataRoute } from "next";

import { locales } from "@/lib/i18n";
import { pageUrl } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

// Static export: lastModified is the build time.
const lastModified = new Date();

const languages = {
  en: pageUrl("en"),
  es: pageUrl("es"),
  "x-default": pageUrl("en"),
};

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: pageUrl(locale),
    lastModified,
    changeFrequency: "monthly",
    priority: locale === "en" ? 1 : 0.9,
    alternates: { languages },
  }));

  // The CVs are text-based PDFs; search engines index them as documents.
  const cvs: MetadataRoute.Sitemap = ["Bryant_Caballero.pdf", "Bryant_Caballero_ES.pdf"].map(
    (file) => ({
      url: `${SITE_URL}/${file}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  return [...pages, ...cvs];
}
