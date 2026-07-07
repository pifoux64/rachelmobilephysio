"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn, getAlternateUrl } from "@/lib/utils";
import type { Locale } from "@/types/content";

interface LanguageSwitcherProps {
  locale: Locale;
  ariaLabel: string;
}

export default function LanguageSwitcher({
  locale,
  ariaLabel,
}: LanguageSwitcherProps) {
  const [hash, setHash] = useState("");

  useEffect(() => {
    setHash(window.location.hash);

    const handleHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const hashMap: Record<string, Record<Locale, string>> = {
    "#accueil": { fr: "#accueil", en: "#home" },
    "#home": { fr: "#accueil", en: "#home" },
    "#a-propos": { fr: "#a-propos", en: "#about" },
    "#about": { fr: "#a-propos", en: "#about" },
    "#services": { fr: "#services", en: "#services" },
    "#avantages": { fr: "#avantages", en: "#benefits" },
    "#benefits": { fr: "#avantages", en: "#benefits" },
    "#contact": { fr: "#contact", en: "#contact" },
  };

  const getHref = (targetLocale: Locale) => {
    const mappedHash =
      hash && hashMap[hash]
        ? hashMap[hash][targetLocale]
        : hash || undefined;
    return getAlternateUrl(targetLocale, mappedHash);
  };

  return (
    <nav aria-label={ariaLabel} className="flex items-center gap-1">
      <Link
        href={getHref("fr")}
        className={cn(
          "flex min-h-11 min-w-11 items-center justify-center rounded-md px-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
          locale === "fr"
            ? "text-forest"
            : "text-text-secondary hover:text-forest"
        )}
        aria-current={locale === "fr" ? "true" : undefined}
        lang="fr"
      >
        FR
      </Link>
      <span className="text-text-secondary/40" aria-hidden="true">
        |
      </span>
      <Link
        href={getHref("en")}
        className={cn(
          "flex min-h-11 min-w-11 items-center justify-center rounded-md px-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
          locale === "en"
            ? "text-forest"
            : "text-text-secondary hover:text-forest"
        )}
        aria-current={locale === "en" ? "true" : undefined}
        lang="en"
      >
        EN
      </Link>
    </nav>
  );
}
