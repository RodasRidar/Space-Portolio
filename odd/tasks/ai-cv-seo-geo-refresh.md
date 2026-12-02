# AI CV refresh + SEO/GEO

Objective: reposition rodasridar.dev from "Fullstack for banking" to "Senior Full-Stack Engineer, AI/LLM Applications" for US companies and startups, and make it the best-structured source about Richard Rodas for search engines and AI answer engines.
Branch: `feat/ai-cv-seo-geo` (from `main`). Delivery: ask-on-risk, one commit per task. Checks: `pnpm lint`, `pnpm build` (no test runner in repo).
Planned by Opus, implemented by Sonnet (user request, L1).

## Source of truth

LinkedIn CV export `Linkedin CV - FS CON IA.pdf` (Dec 2026). Every fact on the site must come from it or from the user. Never invent metrics, links, clients or dates.

Current state (audit, Dec 2026):
- Next.js 13.5.6 App Router, Tailwind, framer-motion. One page: Hero, Experience, Skills, Projects, Footer.
- All content lives in `constants/index.ts` (EN + ES), read through a client-side `LanguageProvider`. Every section is `"use client"`.
- `app/layout.tsx` has title, description and basic OpenGraph only. No canonical, Twitter card, OG image, JSON-LD, robots, sitemap, llms.txt, custom icons.
- Spanish is client-only: it is never indexable and `<html lang>` is always `en` in the served HTML.
- Hero `h1` and metrics start at `opacity: 0` (framer-motion), which delays LCP.
- Header hides all nav links below `sm` with no mobile menu.
- `public/` holds about 70 unused assets from the upstream template (deliveroo, nikedash, roo*.jpg, etc.).
- Positioning and copy say "Fullstack engineering for banking and enterprise", "Open to fullstack and frontend roles". No AI work, no 4Castly, no Hermes, no Python/FastAPI/Redis.
- Profile summary ends with "and US" without a period.

## Specs

S1. Positioning. Role line: "Senior Full-Stack Engineer · AI/LLM Applications" (from CV headline). Hero `h1` must state who and what in plain words and include the name or role (for example: "I build LLM products end to end: agents, RAG and the production stack around them."), with the name visible in the hero. Availability, quoted from the CV: "Open to AI Engineer, Applied AI / LLM Applications Engineer and Senior Full-Stack (AI) roles, remote with US companies or in Lima. Based in Lima, Peru (EST-aligned)." Location line: "Lima, Peru · Remote for US teams (EST-aligned)". Summary in first person, built from the CV summary: "Senior Full-Stack Engineer who builds LLM-powered products end to end: agents with tool calling, retrieval (RAG), MCP integrations and the production backend, frontend and observability around them. 5+ years shipping software for top-tier banks in Peru and Mexico and for ManpowerGroup's global AI talent platform (100K+ users)."

S2. New "Applied AI" section, placed right after the hero and before Experience. Items, from the CV:
- "AI agents in production on WhatsApp for real businesses: Node.js webhooks, Redis, PostgreSQL, tool/function calling, Google Calendar integrations and human handoff. They book appointments and handle payment follow-ups end to end."
- "RAG over PostgreSQL, with multiple LLM providers routed through OpenRouter."
- "Custom MCP servers that connect LLMs to internal tools and data."
- "Eval-driven iteration: evaluation sets to refine agents on quality, accuracy and safety."
Each item gets a short title and its stack as chips.

S3. Projects (rename section to "Things I've built" or similar, no "Side Projects"):
- 4Castly (founder): "multi-tenant forecasting SaaS. React + FastAPI/Pydantic + PostgreSQL, TimesFM forecasts, an LLM that normalizes uploaded sales data, and a chat interface over the results."
- Hermes: "voice-driven dev pipeline (Telegram voice notes → local whisper.cpp → headless Claude Code → voice summary), with a FIFO queue and a two-layer safety system." On the site, write the pipeline as a visual step list, not as an arrow string.
- Magrolabs: "the full production stack, built solo (Node/Express/Prisma API, Next.js storefront, payment webhooks, Axiom observability). Ran an AI-assisted security review with Claude Code that found and fixed 9 vulnerabilities across 4 root causes."
Links (live URL, repo) only if the user provides them. Leave a typed optional `links` field.

S4. Experience synced with the CV: month-precision periods ("Mar 2026 – Aug 2026"), ManpowerGroup marked as remote for a US company (Wisconsin), Globant split in two roles as today, all CV achievements kept (reworded only by S6), plus the ManpowerGroup "distributed team of 10 across the US, India, Mexico, and Peru, with daily collaboration and standups in English" signal, which matters for US recruiters.

S5. Skills. Add a first group "AI & LLM": tool/function calling, RAG, MCP, prompt engineering, evals, OpenAI API, Anthropic API, OpenRouter, whisper.cpp, TimesFM. Add Python, FastAPI, Pydantic, Redis, Prisma, Next.js where they belong. Remove items that are not skills (for example "XSRF protection", "Karma" if redundant). Max 4 groups, max ~10 items each.

S6. Humanized copy, EN and ES. The user asked: "Humaniza la web, no quiero caracteres o cosas que usualmente usa la IA." Rules:
- No em dashes (—) in prose, no "→" in prose, no emoji, no "✅", no "#" bullets.
- Do not use "·" as a sentence separator in prose. It is fine only inside compact metadata rows (tech lists).
- Banned words: leverage, seamless, robust, cutting-edge, passionate, delve, elevate, empower, harness, unlock, journey, spearheaded, results-driven, innovative, "in today's fast-paced", "not just X, but Y".
- First person, active verbs, one idea per sentence, concrete numbers. US English spelling.
- No forced triads in every sentence. Vary sentence length.
- Spanish copy: neutral professional Spanish, same rules.

S7. Technical SEO.
- Metadata: title template (`%s | Richard Rodas`), default title "Richard Rodas | Senior Full-Stack Engineer, AI/LLM Applications", description of 140-160 chars with AI Engineer, LLM, agents, RAG, MCP, TypeScript, Python, remote US. Canonical URL, OpenGraph (with image), Twitter `summary_large_image`, `authors`, `creator`, `keywords` only as a minor hint.
- `app/opengraph-image.tsx` (1200x630, name + role, brand colors from DESIGN.md) and `app/icon` / `apple-icon`.
- `app/robots.ts` and `app/sitemap.ts`.
- One `h1` per page. Sections use `h2`, items `h3`. Landmarks (`header`, `nav`, `main`, `footer`).
- JSON-LD in the server-rendered HTML: `ProfilePage` with `mainEntity` `Person` (name, jobTitle, description, url, image, email, address Lima PE, `sameAs` LinkedIn + GitHub + X, `knowsAbout` AI/LLM topics and stack, `knowsLanguage` en/es/pt, `alumniOf` UPC and CIBERTEC, `hasOccupation`/`worksFor` only where accurate), plus `WebSite`.
- Canonical host: one of `rodasridar.dev` / `www.rodasridar.dev`, the other redirects. The CV links `www.rodasridar.dev` while `metadataBase` uses the apex. Confirm which one Vercel serves as primary and align everything to it.

S8. GEO (generative engine optimization).
- `public/llms.txt` following llmstxt.org: H1 name, one-line summary, sections for Profile, Applied AI work, Projects, Experience, Contact, with links to the page sections and the resume.
- `robots.ts` explicitly allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, Bingbot.
- An "At a glance" block in plain HTML near the top: role, focus, years, location/timezone, work authorization status only if the user provides it, availability, languages, contact. Short factual sentences that an answer engine can quote.
- A short visible FAQ (4-6 questions a recruiter asks: what kind of AI work, remote and timezone, English level, stack, availability, how to contact). Add `FAQPage` JSON-LD for structure, without expecting Google rich results.
- Entity consistency: same name, title and summary across the site, LinkedIn and the GitHub profile README.
- All key content must be present in the initial HTML without JavaScript.

S9. Performance and accessibility.
- Hero `h1`, summary and primary CTA render visible on first paint (no opacity 0 entrance on LCP elements). Keep subtle reveals below the fold, respect `prefers-reduced-motion`.
- Move sections to Server Components where they do not need state. Keep client code only for the language switch and animations.
- Mobile navigation for screens below `sm`.
- Delete unused template assets in `public/`.
- `<html lang>` correct in the served HTML for each locale.
- Footer year computed, not hardcoded.
- Targets: Lighthouse SEO 100, Accessibility ≥ 95, Performance ≥ 95 on mobile.

S10. i18n (recommended approach, user may change it). English at `/` as the canonical primary. Spanish at `/es`, server-rendered, with `alternates.languages` (hreflang en, es, x-default). The header language switch becomes links between routes. Locale detection never redirects crawlers.

S11. Resume files, one per locale (L3). English resume at `/Richard-Rodas-Resume.pdf` (linked from `/`), Spanish resume at `/Richard-Rodas-CV-ES.pdf` (linked from `/es`). Make `cvPath` per locale in the content model now; the old `/Richard_Rodas_CV_FullStack_Developer.pdf` redirects to the English path. The user drops both PDFs in at the end, so T6 keeps the old PDF in place until then and the S11 file swap happens in the final step.

S12. Off-site (user actions, listed in the final report, not code): verify the domain in Google Search Console and Bing Webmaster Tools (Bing feeds ChatGPT search and Copilot), submit the sitemap, align the GitHub profile README headline and About text with S1, add rodasridar.dev to LinkedIn Featured.

## Out of scope for this pass (phase 2, needs user input)

- Case-study pages (`/work/whatsapp-agents`, `/work/4castly`, `/work/hermes`) with problem, approach, architecture, results. They are the strongest SEO/GEO lever after this pass, but need screenshots, links and details that are not in the CV.
- A `/writing` section with technical posts.
- Next.js major upgrade.

## Tasks

| ID | Specs | Route | Status | Commit |
|----|-------|-------|--------|--------|
| T1 | S1, S4, S5, S6 | delegated (Sonnet, user request) | done | 8258b65 |
| T2 | S2, S3, S6, S8 (visible blocks), S9 (mobile nav, hero LCP) | delegated (Sonnet) | done | ae96689 |
| T3 | S9 (server components), S10 | delegated (Sonnet) | done | 3bd2612 |
| T4 | S7, S8 (JSON-LD, robots) | delegated (Sonnet) | done | 763c818 |
| T5 | S8 (llms.txt) | delegated (Sonnet) | done | f2b3e2e |
| T6 | S9 (assets cleanup), S11 | delegated (Sonnet), S11 blocked on resume PDF | done | 19d4af7 |
| T7 | S12 (GitHub profile README in RodasRidar repo) | delegated (Sonnet) | done | uncommitted, RodasRidar repo |
| T8 | all | parent (Opus) verification | pending | |

Task notes:
- T1: rewrite `constants/index.ts` content model. Add types for `appliedAi`, `faq`, `glance`, optional project `links`. Keep EN and ES in sync.
- T2: new components `AppliedAI`, `AtAGlance`, `FAQ`; update `Projects`, `Hero`, `Header`. Reuse `SectionHeading`, `Reveal`, design tokens from `tailwind.config.ts` and DESIGN.md. Section numbering stays consistent.
- T3: `app/[locale]` or `app/page.tsx` + `app/es/page.tsx` sharing one server page component. Pick the simplest that yields correct `lang` and hreflang in Next 13.5.
- T4: `layout.tsx` metadata, `opengraph-image.tsx`, icons, `robots.ts`, `sitemap.ts`, JSON-LD component.
- T8 verification: `pnpm lint`, `pnpm build`; `curl` the built pages and confirm h1, summary, Applied AI, FAQ and JSON-LD are in the raw HTML; validate JSON-LD (schema.org validator); grep the copy for banned characters/words from S6; Lighthouse mobile.

Risk: item 3 is not touched (no consumed contracts). Old resume URL change is covered by a redirect. No high-risk item expected.

## Log

L1 (2026-12-02, user, verbatim): "Basándote en este nuevo CV orientado a un nuevo puesto, vamos a crear un plan para poder ajustar mi portafolio web a este nuevo CV. Para ello necesito que revises lo que actualmente tenemos y compares o agregues y modifiquemos según este nuevo CV que se encuentra en LinkedIn. Optimicemos para un correcto SEO y con las mejores prácticas de portafolios profesionales web. Estoy apunbtando a puestos en USA y Startups . Humaniza la web, no quiero caracteres o cosas que usualmente usa la IA. Ademas LLevemos el SEO y GEO al TOP de todo. (haz el plan con opus inmplementa con Sonet)"

L2 (2026-12-02, Opus): audit done, plan written. Waiting for user approval before implementation. Open inputs: final resume PDF (S11), public links for 4Castly/Hermes/Magrolabs (S3), canonical host www vs apex (S7), US work authorization wording if any (S8).

L3 (2026-12-02, user, verbatim): "si implemente al final movemos el pdf del CV en espanol e ingles". Plan approved. S11 rewritten for EN + ES resume files added at the end. Engram mirror pending (session cwd is the RodasRidar repo).

L4 (Sonnet): T1 done in 8258b65. Observed: pnpm lint and pnpm build pass. CV month-level dates are not in this document, so periods keep year precision (open item).

L5 (Sonnet): T2 done in ae96689. Observed: pnpm lint and pnpm build pass. Hero h1/summary/CTA no longer animate from opacity 0; mobile menu below lg.

L6 (Sonnet): T3 done in 3bd2612. Route groups (en) and (es)/es with separate root layouts. Observed: pnpm lint and build pass; served / has lang=en, /es lang=es, one h1 each, canonical and hreflang (en, es, x-default) present, /nope returns 404. Language switch is now links; LanguageProvider removed.

L7 (Sonnet): T4 done in 763c818. Next 13.5 has no next/og, so ImageResponse comes from next/server. Observed: lint and build pass; en social card lives at app root so /opengraph-image returns 200 (es card is /es/opengraph-image-1nkm95, route-group routes get a hash suffix); /robots.txt, /sitemap.xml, /icon return 200. Person image omitted (no portrait asset); worksFor omitted (employment end date unknown). Build prints a metadataBase warning for the root-level images; the served pages are unaffected.

L8 (Sonnet): T5 done in f2b3e2e. Observed: lint and build pass. llms.txt links the final resume paths (/Richard-Rodas-Resume.pdf, /Richard-Rodas-CV-ES.pdf), which exist only after the user adds the PDFs.

L9 (Sonnet): T6 done in 19d4af7. Deleted 75 unreferenced files from public/ (each checked with grep; kept the old PDF and llms.txt). cvPath is per locale; next.config.js redirects the old PDF path to /Richard-Rodas-Resume.pdf. Observed: lint and build pass. Until the user adds the two new PDFs, the resume links and the redirect target return 404.

L10 (Sonnet): T7 done as an uncommitted change in /Users/rodasridar/Documents/GitHub/RodasRidar/README.md (headline, location line, About me, emoji removed from prose). The portfolio badge still links www.rodasridar.dev, which 308-redirects to the apex.

L11 (Sonnet): verification run on the production build (pnpm start). / has lang=en, /es lang=es; one h1 each; hero summary, #applied-ai, #faq, header/nav/main/footer, canonical and hreflang (en, es, x-default) and one JSON-LD graph (WebSite, ProfilePage/Person, FAQPage) are in the raw HTML. /robots.txt, /sitemap.xml, /llms.txt, /opengraph-image return 200; old PDF path returns 308 to /Richard-Rodas-Resume.pdf (404 until the PDFs are added). Copy grep: em dash 0, arrow 0, emoji 0, banned words 0. Lighthouse not run.

L12 (2026-12-02, user, verbatim): "Con un agente en paralelo de Opus y toma mi CV y lo que ya sabes de mis proyectos y tecnologias , lo ajustes y lo optimices para ese tipo de puestos. Necesito que utilices correctamente ATS y el SEO para poder posicionar a mi CV como el mejor, Evita usar palabras y signos que usualmente usa la IA, es decir, humaniza el CV y usaras esas 2 verciones en formato PDF para agregarlo a las descargar. Ademas en una tarea en paralelo Modificarás el branding o uso de los iconos dentro de la web. En este caso te estoy pasando el logo de mi marca Rodas Rigar."

L13 (2026-12-02, user, verbatim): "Para los proyectos IA que he tenido en Mac o las Forecastly y demás, ponlos en una sección llamada Side Projects. Por ejemplo, para lo de los agentes de IA por WhatsApp, que fue freelance, pone el año en el que los estuve haciendo, o sea, 2026. Lo de MacroLabs fue desde mayo de 2025 hasta julio del 2026. Y lo de Forecastly, déjalo también 2026." (speech-to-text: "Mac o las"/"MacroLabs" = Magrolabs, "Forecastly" = 4Castly)

New specs: S13 ATS-optimized resume, EN + ES PDFs, "Side Projects" section with WhatsApp AI agents (freelance, 2026), Magrolabs (May 2025 - Jul 2026), 4Castly (2026), Hermes (undated). Public PDFs omit the phone number. S14 brand: RR logo from the brand kit (`brand-src/`, copied from the user's zip) replaces generated icons and appears in the site header and social cards. T9 (S13, Opus agent) and T10 (S14, Sonnet agent) run in parallel with disjoint edit surfaces; parent owns git.

L14 (Opus parent): T9 done. ATS resumes built from resume/ (build.sh + set-metadata.py), EN and ES PDFs 2 pages each, metadata Title/Author/Keywords set, 0 banned chars/words, no phone. Old PDF removed; /Richard_Rodas_CV_FullStack_Developer.pdf 308 to /Richard-Rodas-Resume.pdf; both new PDFs serve 200 application/pdf. T10 done in 6c65049 (brand). Mobile 375px check: no horizontal overflow.
