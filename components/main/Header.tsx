"use client";

import { useState } from "react";
import { navHrefs, type Locale, type UIStrings } from "@/constants";
import Logo from "@/components/brand/Logo";
import { localePaths } from "@/lib/locales";

const options: Locale[] = ["en", "es"];

export default function Header({
  locale,
  name,
  cvPath,
  nav,
}: {
  locale: Locale;
  name: string;
  cvPath: string;
  nav: UIStrings["nav"];
}) {
  const [open, setOpen] = useState(false);

  const links = [
    { href: navHrefs.appliedAi, label: nav.appliedAi },
    { href: navHrefs.experience, label: nav.experience },
    { href: navHrefs.skills, label: nav.skills },
    { href: navHrefs.projects, label: nav.projects },
    { href: navHrefs.faq, label: nav.faq },
    { href: navHrefs.contact, label: nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-canvas/90 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-6 py-3">
        <a
          href="#top"
          aria-label={`${name}, ${locale === "es" ? "inicio" : "home"}`}
          className="flex items-center gap-3 font-display text-lg tracking-[-0.01em] text-ink"
        >
          <Logo className="h-6 w-auto shrink-0" />
          <span className="hidden sm:inline">{name}</span>
        </a>
        <nav
          aria-label={nav.mainNav}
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
            aria-label={nav.languageSwitch}
            className="flex items-center rounded-full border border-hairline p-0.5 font-mono text-xs uppercase tracking-[0.02em]"
          >
            {options.map((option) => (
              <a
                key={option}
                href={localePaths[option]}
                hrefLang={option}
                lang={option}
                aria-current={locale === option ? "true" : undefined}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  locale === option
                    ? "bg-primary text-on-dark"
                    : "text-body-muted hover:text-ink"
                }`}
              >
                {option}
              </a>
            ))}
          </div>

          <a
            href={cvPath}
            className="hidden rounded-full bg-primary px-5 py-2 text-sm font-medium text-on-dark transition-opacity hover:opacity-85 sm:inline"
          >
            {nav.downloadCv}
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? nav.closeMenu : nav.openMenu}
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
                href={cvPath}
                className="block py-3 text-base text-ink underline underline-offset-4"
              >
                {nav.downloadCv}
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
