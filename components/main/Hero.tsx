"use client";

import Reveal from "@/components/sub/Reveal";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export default function Hero() {
  const { t } = useLanguage();
  const { profile, metrics } = t;

  // The h1, summary and primary CTA are plain elements (no entrance
  // animation) so they are visible on first paint and can be the LCP.
  return (
    <section aria-label={t.ui.hero.introLabel} className="pb-16 pt-20 sm:pt-28">
      <p className="font-display text-2xl tracking-[-0.01em] text-ink">
        {profile.name}
      </p>
      <p className="mt-2 font-mono text-sm uppercase tracking-[0.02em] text-body-muted">
        {profile.role}
      </p>
      <p className="mt-1 font-mono text-sm uppercase tracking-[0.02em] text-body-muted">
        {profile.location}
      </p>

      <h1 className="mt-8 max-w-4xl font-display text-[clamp(2.25rem,6.5vw,4.75rem)] font-normal leading-[1.05] tracking-[-0.02em] text-ink">
        {t.ui.hero.headline}
      </h1>

      <p className="mt-8 max-w-2xl text-lg leading-[1.4] text-body-muted">
        {profile.summary}
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-6">
        <a
          href={`mailto:${profile.email}`}
          className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-on-dark transition-opacity hover:opacity-85"
        >
          {t.ui.hero.getInTouch}
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-base text-ink underline underline-offset-4 transition-colors hover:text-action-blue"
        >
          LinkedIn
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-base text-ink underline underline-offset-4 transition-colors hover:text-action-blue"
        >
          GitHub
        </a>
      </div>

      <Reveal className="mt-20">
        <dl className="grid grid-cols-1 gap-10 rounded-lg bg-deep-green px-8 py-12 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/15 sm:px-12 sm:py-16">
          {metrics.map((metric) => (
            <div
              key={metric.context}
              className="sm:px-8 sm:first:pl-0 sm:last:pr-0"
            >
              <dt className="sr-only">{metric.label}</dt>
              <dd className="font-display text-5xl font-normal tracking-[-0.01em] text-on-dark sm:text-6xl">
                {metric.value}
              </dd>
              <dd className="mt-3 text-base text-white/80">{metric.label}</dd>
              <dd className="mt-2 font-mono text-xs uppercase tracking-[0.02em] text-white/60">
                {metric.context}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
