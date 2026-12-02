import Reveal from "@/components/sub/Reveal";
import SectionHeading from "@/components/sub/SectionHeading";
import type { Content } from "@/constants";

export default function AppliedAI({ t }: { t: Content }) {

  return (
    <section id="applied-ai" className="scroll-mt-20 pb-28">
      <SectionHeading index="01" title={t.ui.sections.appliedAi} />
      <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2">
        {t.appliedAi.map((item, i) => (
          <Reveal
            key={item.title}
            delay={i * 0.06}
            className="border-t border-hairline pt-6"
          >
            <h3 className="font-display text-2xl font-normal leading-[1.3] text-ink">
              {item.title}
            </h3>
            <p className="mt-3 text-base leading-[1.5] text-body-muted">
              {item.description}
            </p>
            <ul
              aria-label={t.ui.common.stackLabel}
              className="mt-5 flex flex-wrap gap-2"
            >
              {item.stack.map((chip) => (
                <li
                  key={chip}
                  className="rounded-xl border border-border-light px-3 py-1 font-mono text-xs text-body-muted"
                >
                  {chip}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
