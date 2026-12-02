import type { Metadata } from "next";
import type { Locale } from "@/constants";
import { localePaths } from "@/lib/locales";

/** Canonical origin. www.rodasridar.dev redirects to this apex host. */
export const SITE_URL = "https://rodasridar.dev";

export const SITE_NAME = "Richard Rodas";
export const X_HANDLE = "@rodasridar";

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

type SeoCopy = {
  title: string;
  description: string;
  ogLocale: string;
  ogAlternateLocale: string;
  ogImageAlt: string;
  keywords: string[];
};

// Descriptions are 140-160 characters.
const seoCopy: Record<Locale, SeoCopy> = {
  en: {
    title: "Richard Rodas | Senior Full-Stack Engineer, AI/LLM Applications",
    description:
      "AI Engineer and Senior Full-Stack developer in Lima, Peru. I build LLM agents, RAG pipelines and MCP servers in TypeScript and Python. Remote for US teams.",
    ogLocale: "en_US",
    ogAlternateLocale: "es_ES",
    ogImageAlt:
      "Richard Rodas, Senior Full-Stack Engineer for AI/LLM applications",
    keywords: [
      "AI Engineer",
      "Applied AI Engineer",
      "LLM applications",
      "AI agents",
      "RAG",
      "MCP",
      "Full-Stack Engineer",
      "TypeScript",
      "Python",
      "Remote",
    ],
  },
  es: {
    title:
      "Richard Rodas | Ingeniero Full-Stack Senior, aplicaciones de IA/LLM",
    description:
      "AI Engineer y desarrollador Full-Stack Senior en Lima, Perú. Construyo agentes LLM, RAG y servidores MCP con TypeScript y Python. Remoto para equipos de EE. UU.",
    ogLocale: "es_ES",
    ogAlternateLocale: "en_US",
    ogImageAlt:
      "Richard Rodas, Ingeniero Full-Stack Senior en aplicaciones de IA/LLM",
    keywords: [
      "AI Engineer",
      "ingeniero de IA",
      "aplicaciones LLM",
      "agentes de IA",
      "RAG",
      "MCP",
      "ingeniero Full-Stack",
      "TypeScript",
      "Python",
      "remoto",
    ],
  },
};

export function getSeoCopy(locale: Locale): SeoCopy {
  return seoCopy[locale];
}

export function buildMetadata(locale: Locale): Metadata {
  const copy = seoCopy[locale];
  const url = localeUrl(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: copy.title, template: `%s | ${SITE_NAME}` },
    description: copy.description,
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    keywords: copy.keywords,
    alternates: {
      canonical: localePaths[locale],
      languages: alternateLanguages(),
    },
    openGraph: {
      type: "website",
      title: copy.title,
      description: copy.description,
      url,
      siteName: SITE_NAME,
      locale: copy.ogLocale,
      alternateLocale: [copy.ogAlternateLocale],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      creator: X_HANDLE,
      site: X_HANDLE,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    themeColor: "#17171c",
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    },
  };
}
