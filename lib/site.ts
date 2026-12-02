import type { Metadata } from "next";
import { content, type Locale } from "@/constants";
import { localePaths } from "@/lib/locales";

/** Canonical origin. www.rodasridar.dev redirects to this apex host. */
export const SITE_URL = "https://rodasridar.dev";

export function localeUrl(locale: Locale): string {
  return locale === "en" ? SITE_URL : `${SITE_URL}${localePaths.es}`;
}

export function alternateLanguages(): Record<string, string> {
  return {
    en: localePaths.en,
    es: localePaths.es,
    "x-default": localePaths.en,
  };
}

export function buildMetadata(locale: Locale): Metadata {
  const t = content[locale];
  return {
    metadataBase: new URL(SITE_URL),
    title: t.profile.name,
    description: t.profile.description,
    alternates: {
      canonical: localePaths[locale],
      languages: alternateLanguages(),
    },
  };
}
