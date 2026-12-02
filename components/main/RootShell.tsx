import JsonLd from "@/components/main/JsonLd";
import Header from "@/components/main/Header";
import { fontVariables } from "@/lib/fonts";
import { content, type Locale } from "@/constants";
import { localeHtmlLang } from "@/lib/locales";

/**
 * Shared <html>/<body> for each locale root layout. Server-rendered so the
 * correct `lang` attribute is present in the initial HTML.
 */
export default function RootShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const t = content[locale];
  return (
    <html lang={localeHtmlLang[locale]}>
      <body className={`${fontVariables} font-sans`}>
        <Header
          locale={locale}
          name={t.profile.name}
          cvPath={t.profile.cvPath}
          nav={t.ui.nav}
        />
        {children}
        <JsonLd locale={locale} />
      </body>
    </html>
  );
}
