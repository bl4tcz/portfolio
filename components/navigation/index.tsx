"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import type { IDictionary, Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface INavigationProps {
  lang: Locale;
  labels: IDictionary["nav"];
  cvHref: string;
}

export function Navigation({ lang, labels, cvHref }: INavigationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const otherLang: Locale = lang === "en" ? "es" : "en";

  function switchLanguage() {
    document.cookie = `NEXT_LOCALE=${otherLang}; path=/; max-age=31536000; samesite=lax`;
    router.push(pathname.replace(`/${lang}`, `/${otherLang}`));
  }

  const sectionLinks = [
    { href: "#experience", label: labels.experience },
    { href: "#projects", label: labels.projects },
    { href: "#contact", label: labels.contact },
  ];

  return (
    <nav className="bg-background/85 sticky top-0 z-50 backdrop-blur">
      <div className="mx-auto flex w-full max-w-2xl items-center justify-between gap-4 px-5 py-3">
        <Link
          href={`/${lang}`}
          aria-label={labels.home}
          className="font-display text-foreground text-lg font-bold tracking-tight"
        >
          BC.
        </Link>
        <div className="flex items-center gap-4 sm:gap-6">
          {sectionLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted-foreground hover:text-foreground hidden text-sm transition-colors sm:inline"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={switchLanguage}
            aria-label={labels.switchLanguage}
            className="text-muted-foreground hover:text-foreground flex items-center gap-1 text-xs font-medium transition-colors"
          >
            <span className={cn(lang === "en" && "text-foreground")}>EN</span>
            <span aria-hidden="true">/</span>
            <span className={cn(lang === "es" && "text-foreground")}>ES</span>
          </button>
          <a
            href={cvHref}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-primary-foreground flex h-8 items-center rounded-full px-4 text-sm font-medium transition-opacity hover:opacity-85"
          >
            {labels.cv}
          </a>
        </div>
      </div>
    </nav>
  );
}
