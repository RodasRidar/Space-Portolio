"use client";

import Reveal from "@/components/sub/Reveal";
import SectionHeading from "@/components/sub/SectionHeading";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export default function FAQ() {
  const { t } = useLanguage();

  return (
    <section id="faq" className="scroll-mt-20 pb-28">
      <SectionHeading index="05" title={t.ui.sections.faq} />
      <dl className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2">
        {t.faq.map((item, i) => (
          <Reveal
            key={item.question}
            delay={i * 0.04}
            className="border-t border-hairline pt-6"
          >
            <dt>
              <h3 className="font-display text-xl font-normal leading-[1.3] text-ink">
                {item.question}
              </h3>
            </dt>
            <dd className="mt-3 text-base leading-[1.5] text-body-muted">
              {item.answer}
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
