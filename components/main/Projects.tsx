"use client";

import Reveal from "@/components/sub/Reveal";
import SectionHeading from "@/components/sub/SectionHeading";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export default function Projects() {
  const { t } = useLanguage();
  const { projects } = t;

  return (
    <section id="projects" className="scroll-mt-20 pb-28">
      <SectionHeading index="04" title={t.ui.sections.projects} />
      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal
            key={project.name}
            delay={i * 0.06}
            className="flex flex-col rounded-sm bg-soft-stone p-8"
          >
            <h3 className="font-display text-[2rem] font-normal leading-[1.2] tracking-[-0.01em] text-ink">
              {project.name}
            </h3>
            {project.role ? (
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.02em] text-body-muted">
                {project.role}
              </p>
            ) : null}
            <p className="mt-4 text-base leading-[1.5] text-body-muted">
              {project.description}
            </p>
            {project.steps ? (
              <ol
                aria-label={t.ui.common.pipelineLabel}
                className="mt-5 space-y-3"
              >
                {project.steps.map((step, n) => (
                  <li key={step} className="flex items-start gap-3 text-base text-ink">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ink/20 font-mono text-xs text-body-muted"
                    >
                      {n + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            ) : null}
            {project.links && project.links.length > 0 ? (
              <ul className="mt-5 flex flex-wrap gap-5">
                {project.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base text-ink underline underline-offset-4 transition-colors hover:text-action-blue"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="mt-auto pt-8">
              <p className="border-t border-ink/10 pt-4 font-mono text-xs uppercase tracking-[0.02em] text-body-muted">
                {project.tech.join(" · ")}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
