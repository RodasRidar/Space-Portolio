"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";

export default function AtAGlance() {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="glance-heading"
      className="mb-24 rounded-sm bg-soft-stone p-8 sm:p-10"
    >
      <h2
        id="glance-heading"
        className="font-mono text-sm uppercase tracking-[0.02em] text-body-muted"
      >
        {t.ui.sections.glance}
      </h2>
      <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-[9rem_1fr]">
        {t.glance.map((item) => (
          <div key={item.label} className="contents">
            <dt className="font-mono text-xs uppercase tracking-[0.02em] text-muted sm:pt-1">
              {item.label}
            </dt>
            <dd className="text-base leading-[1.5] text-ink">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
