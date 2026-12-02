"use client";

import { useState } from "react";
import { navHrefs, type Locale } from "@/constants";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export default function Header() {
  const { locale, setLocale, t } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = [
    { href: navHrefs.appliedAi, label: t.ui.nav.appliedAi },
    { href: navHrefs.experience, label: t.ui.nav.experience },
    { href: navHrefs.skills, label: t.ui.nav.skills },
    { href: navHrefs.projects, label: t.ui.nav.projects },
    { href: navHrefs.faq, label: t.ui.nav.faq },
    { href: navHrefs.contact, label: t.ui.nav.contact },
  ];

  const options: Locale[] = ["en", "es"];

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-canvas/90 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-6 py-3">
        <a
          href="#top"
          className="font-display text-lg tracking-[-0.01em] text-ink"
        >
          {t.profile.name}
        </a>
        <nav
          aria-label={t.ui.nav.mainNav}
          className="flex items-center gap-4 text-sm lg:gap-6"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hidden text-body-muted transition-colors hover:text-ink lg:inline"
            >
              {link.label}
            </a>
          ))}

          <div
            role="group"
            aria-label={t.ui.nav.languageSwitch}
            className="flex items-center rounded-full border border-hairline p-0.5 font-mono text-xs uppercase tracking-[0.02em]"
          >
            {options.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setLocale(option)}
                aria-pressed={locale === option}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  locale === option
                    ? "bg-primary text-on-dark"
                    : "text-body-muted hover:text-ink"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <a
            href={t.profile.cvPath}
            className="hidden rounded-full bg-primary px-5 py-2 text-sm font-medium text-on-dark transition-opacity hover:opacity-85 sm:inline"
          >
            {t.ui.nav.downloadCv}
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.ui.nav.closeMenu : t.ui.nav.openMenu}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-ink lg:hidden"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <path d="M3 3l10 10M13 3L3 13" />
              ) : (
                <path d="M2 4h12M2 8h12M2 12h12" />
              )}
            </svg>
          </button>
        </nav>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="border-t border-hairline bg-canvas lg:hidden"
        >
          <ul className="mx-auto w-full max-w-5xl px-6 py-3">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="sm:hidden">
              <a
                href={t.profile.cvPath}
                className="block py-3 text-base text-ink underline underline-offset-4"
              >
                {t.ui.nav.downloadCv}
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
