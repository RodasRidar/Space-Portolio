export type Locale = "en" | "es";

export type Metric = {
  value: string;
  label: string;
  context: string;
};

export type Job = {
  period: string;
  role: string;
  company: string;
  /** Short work-mode note, for example "Remote, US company (Wisconsin)". */
  workMode?: string;
  context: string;
  achievements: string[];
  tech: string[];
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  name: string;
  role?: string;
  description: string;
  /** Ordered pipeline steps, rendered as a visual step list. */
  steps?: string[];
  tech: string[];
  /** Only filled in when the owner provides public URLs. */
  links?: ProjectLink[];
};

export type AppliedAIItem = {
  title: string;
  description: string;
  stack: string[];
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type GlanceItem = {
  label: string;
  value: string;
};

export type UIStrings = {
  nav: {
    appliedAi: string;
    experience: string;
    skills: string;
    projects: string;
    faq: string;
    contact: string;
    downloadCv: string;
    openMenu: string;
    closeMenu: string;
    languageSwitch: string;
    mainNav: string;
  };
  hero: {
    headline: string;
    getInTouch: string;
    introLabel: string;
  };
  sections: {
    glance: string;
    appliedAi: string;
    experience: string;
    skills: string;
    projects: string;
    faq: string;
    contact: string;
  };
  footer: {
    heading: string;
    subhead: string;
    languagesLabel: string;
    educationLabel: string;
    certificationsLabel: string;
  };
  common: {
    stackLabel: string;
    pipelineLabel: string;
  };
};

export type Content = {
  profile: {
    name: string;
    role: string;
    location: string;
    email: string;
    linkedin: string;
    github: string;
    x: string;
    cvPath: string;
    summary: string;
    availability: string;
    /** Short, plain-text description reused by metadata and JSON-LD. */
    description: string;
  };
  metrics: Metric[];
  glance: GlanceItem[];
  appliedAi: AppliedAIItem[];
  experience: Job[];
  skillGroups: SkillGroup[];
  projects: Project[];
  faq: FaqItem[];
  languages: string;
  education: string;
  certifications: string;
  ui: UIStrings;
};

const en: Content = {
  profile: {
    name: "Richard Rodas",
    role: "Senior Full-Stack Engineer · AI/LLM Applications",
    location: "Lima, Peru · Remote for US teams (EST-aligned)",
    email: "richard@rodasridar.dev",
    linkedin: "https://linkedin.com/in/rodasridar",
    github: "https://github.com/rodasridar",
    x: "https://x.com/rodasridar",
    cvPath: "/Richard-Rodas-Resume.pdf",
    summary:
      "Senior Full-Stack Engineer who builds LLM-powered products end to end: agents with tool calling, retrieval (RAG), MCP integrations and the production backend, frontend and observability around them. 5+ years shipping software for top-tier banks in Peru and Mexico and for ManpowerGroup's global AI talent platform (100K+ users).",
    availability:
      "Open to AI Engineer, Applied AI / LLM Applications Engineer and Senior Full-Stack (AI) roles, remote with US companies or in Lima. Based in Lima, Peru (EST-aligned).",
    description:
      "Senior Full-Stack Engineer in Lima, Peru, building LLM applications: agents with tool calling, RAG and MCP servers, plus the TypeScript and Python production stack around them. Remote for US teams.",
  },
  metrics: [
    {
      value: "~90%",
      label: "less manual screening",
      context: "AI candidate matching, ManpowerGroup",
    },
    {
      value: "~60%",
      label: "faster transaction processing",
      context: "Biometric digital signature, Globant",
    },
    {
      value: "~60%",
      label: "fewer security vulnerabilities",
      context: "Enterprise SSO, ADEX",
    },
  ],
  glance: [
    { label: "Role", value: "Senior Full-Stack Engineer, AI/LLM Applications" },
    {
      label: "Focus",
      value:
        "LLM agents with tool calling, RAG, MCP servers, evals, and the production stack around them",
    },
    { label: "Experience", value: "5+ years shipping production software" },
    { label: "Location", value: "Lima, Peru (EST-aligned)" },
    {
      label: "Availability",
      value:
        "Open to AI Engineer, Applied AI / LLM Applications Engineer and Senior Full-Stack (AI) roles, remote with US companies or in Lima",
    },
    {
      label: "Languages",
      value: "Spanish (native), English (C1), Portuguese (professional)",
    },
    { label: "Contact", value: "richard@rodasridar.dev" },
  ],
  appliedAi: [
    {
      title: "AI agents on WhatsApp",
      description:
        "I run AI agents in production on WhatsApp for real businesses. They book appointments and handle payment follow-ups end to end, using tool/function calling, Google Calendar integrations and human handoff.",
      stack: [
        "Node.js",
        "Webhooks",
        "Redis",
        "PostgreSQL",
        "Tool calling",
        "Google Calendar",
      ],
    },
    {
      title: "RAG over PostgreSQL",
      description:
        "Retrieval over PostgreSQL, with multiple LLM providers routed through OpenRouter.",
      stack: ["RAG", "PostgreSQL", "OpenRouter"],
    },
    {
      title: "Custom MCP servers",
      description:
        "I build MCP servers that connect LLMs to internal tools and data.",
      stack: ["MCP", "Tool calling"],
    },
    {
      title: "Eval-driven iteration",
      description:
        "I use evaluation sets to refine agents on quality, accuracy and safety.",
      stack: ["Evals", "Prompt engineering"],
    },
  ],
  experience: [
    {
      period: "Mar 2026 – Aug 2026",
      role: "Senior Full Stack Developer",
      company: "ManpowerGroup",
      workMode: "Remote, US company (Wisconsin)",
      context:
        "Global AI-powered talent acquisition suite used by 100K+ recruiters",
      achievements: [
        "Built the Candidate Match module (Angular 21 + TypeScript), the core AI matching feature that processes batches of up to 1,000 candidates per run, cutting manual screening work by ~90%. Integrated third-party services (Vyndly) against a Nest.js backend.",
        "Developed an organization-wide blog and content platform (100K+ users): 20+ UIs across 4 modules, from design to production.",
        "Integrated REST microservices (Nest.js) into the Nx monorepo, connecting Angular modules to backend services.",
        "Automated repetitive content workflows with reusable AI skills, saving ~4 hours per week and standardizing production across teams.",
        "Worked in a distributed team of 10 across the US, India, Mexico, and Peru, with daily collaboration and standups in English.",
      ],
      tech: [
        "Angular 21",
        "TypeScript",
        "NgRx",
        "PrimeNG",
        "Nx",
        "Jest",
        "Cypress",
        "Nest.js",
        "Node.js",
        "Azure DevOps",
      ],
    },
    {
      period: "Apr 2025 – Mar 2026",
      role: "Senior Full Stack Developer",
      company: "Globant",
      context:
        "High-security branch platform for agents of a leading regional bank",
      achievements: [
        "Built the frontend of a biometric digital-signature flow (card + biometrics) for signing bank contracts, cutting agents' transaction processing time by ~60%.",
        "Led the frontend of the Angular 14 to 16 migration while keeping the agent platform in production.",
        "Developed secure UIs for sensitive banking operations under strict security and compliance requirements.",
        "Contributed backend REST APIs (Nest.js, TypeScript) within a microservices architecture, owning features beyond the Angular UI.",
      ],
      tech: [
        "Angular 14/16",
        "TypeScript",
        "NgRx",
        "RxJS",
        "Nest.js",
        "Node.js",
        "PostgreSQL",
        "AWS Lambda",
        "Micro-frontends",
      ],
    },
    {
      period: "May 2024 – Apr 2025",
      role: "Full Stack Developer",
      company: "Globant",
      context:
        "Digital FX exchange product with preferential rates at a leading regional bank",
      achievements: [
        "Built user-facing UIs for the FX flow inside a micro-frontend architecture (Angular + React), using NgRx/Redux and RxJS for state management.",
        "Executed the Angular 13 to 16 migration and implemented XSRF token protection against CSRF attacks.",
        "Instrumented key flows with GA4 and Adobe Analytics for product and conversion tracking.",
        "Contributed backend REST APIs (Nest.js, TypeScript) within a microservices architecture.",
      ],
      tech: [
        "Angular 13/16",
        "TypeScript",
        "NgRx",
        "RxJS",
        "React",
        "Nest.js",
        "Node.js",
        "PostgreSQL",
        "Micro-frontends",
        "GA4",
      ],
    },
    {
      period: "Nov 2023 – May 2024",
      role: "Semi-Senior Full Stack Developer",
      company: "Social Capital Group",
      context:
        "Internal business platforms owned end to end, from UI to database",
      achievements: [
        "Developed and optimized backend microservices (Nest.js) and the Angular frontend within a micro-frontend architecture.",
        "Designed and optimized MySQL databases and data-access layers.",
        "Implemented CI/CD pipelines and supported deployments on AWS (S3, Lambda, RDS).",
      ],
      tech: [
        "Angular",
        "TypeScript",
        "NgRx",
        "Tailwind CSS",
        "Nest.js",
        "Node.js",
        "Docker",
        "AWS",
        "MySQL",
        "Micro-frontends",
      ],
    },
    {
      period: "Jul 2023 – Sep 2023",
      role: "Semi-Senior Full Stack Developer",
      company: "T-ID Solutions",
      context: "Vehicle-identification solutions for the German TÖNNJES group",
      achievements: [
        "Migrated a legacy ASP.NET + Angular monolith to a microservices architecture (Nest.js backend, Angular and React micro-frontends), improving application performance by ~50%.",
        "Performed integration testing and supported escalated technical incidents.",
      ],
      tech: [
        "Angular",
        "React",
        "TypeScript",
        "NgRx",
        "Nest.js",
        "Node.js",
        "PostgreSQL",
        "MongoDB",
        "Azure DevOps",
        "Docker",
      ],
    },
    {
      period: "Aug 2022 – Jul 2023",
      role: "Semi-Senior Full Stack Developer",
      company: "ADEX",
      context:
        "Internal web applications for Peru's leading exporters association",
      achievements: [
        "Designed and built a company-wide Single Sign-On (Angular + Nest.js) that centralized employee access, with a security audit measuring ~60% fewer vulnerabilities.",
        "Delivered dashboards, advanced filters and search improvements across management modules in Agile sprints.",
        "Built components, tests and refactors in React for an internal OKR management system.",
      ],
      tech: [
        "React",
        "Angular",
        "TypeScript",
        "NgRx",
        "Tailwind CSS",
        "Nest.js",
        "Node.js",
        "MySQL",
        "AWS",
        "Figma",
      ],
    },
    {
      period: "Jul 2021 – Jun 2022",
      role: "Junior Full Stack Developer",
      company: "Vida Software",
      context:
        "Multi-tenant SaaS platform for business data analytics with embedded Power BI",
      achievements: [
        "Built frontend features (Angular) and backend services (Node.js/Express) powering the multi-tenant SaaS platform.",
        "Designed and managed the PostgreSQL layer supporting each client's data models and reporting.",
        "Integrated Power BI dashboards so each client could visualize its own business data.",
      ],
      tech: [
        "Node.js",
        "Express",
        "Angular",
        "TypeScript",
        "NgRx",
        "PostgreSQL",
        "REST APIs",
      ],
    },
  ],
  skillGroups: [
    {
      title: "AI & LLM",
      items: [
        "Tool/function calling",
        "RAG",
        "MCP",
        "Prompt engineering",
        "Evals",
        "OpenAI API",
        "Anthropic API",
        "OpenRouter",
        "whisper.cpp",
        "TimesFM",
      ],
    },
    {
      title: "Frontend",
      items: [
        "TypeScript",
        "React",
        "Next.js",
        "Angular",
        "RxJS",
        "NgRx",
        "Micro-frontends",
        "Tailwind CSS",
        "PrimeNG",
      ],
    },
    {
      title: "Backend & Data",
      items: [
        "Node.js",
        "Nest.js",
        "Express",
        "Python",
        "FastAPI",
        "Pydantic",
        "Prisma",
        "PostgreSQL",
        "Redis",
        "MySQL",
      ],
    },
    {
      title: "Cloud, DevOps & Testing",
      items: [
        "AWS",
        "Azure DevOps",
        "Docker",
        "CI/CD",
        "Nx",
        "Git",
        "Jest",
        "Cypress",
        "Axiom",
      ],
    },
  ],
  projects: [
    {
      name: "4Castly",
      role: "Founder",
      description:
        "A multi-tenant forecasting SaaS. React and FastAPI/Pydantic on PostgreSQL, TimesFM for the forecasts, an LLM that normalizes uploaded sales data, and a chat interface over the results.",
      tech: ["React", "FastAPI", "Pydantic", "PostgreSQL", "TimesFM", "LLMs"],
    },
    {
      name: "Hermes",
      description:
        "A voice-driven dev pipeline with a FIFO queue and a two-layer safety system.",
      steps: [
        "Telegram voice note",
        "Local whisper.cpp transcription",
        "Headless Claude Code run",
        "Voice summary back",
      ],
      tech: ["Telegram", "whisper.cpp", "Claude Code"],
    },
    {
      name: "Magrolabs",
      description:
        "I built the full production stack solo: a Node/Express/Prisma API, a Next.js storefront, payment webhooks and Axiom observability. An AI-assisted security review with Claude Code found and fixed 9 vulnerabilities across 4 root causes.",
      tech: ["Next.js", "Node.js", "Express", "Prisma", "PostgreSQL", "Axiom"],
    },
  ],
  faq: [
    {
      question: "What kind of AI work do you do?",
      answer:
        "I build LLM-powered products end to end. That includes AI agents in production on WhatsApp with tool calling and human handoff, RAG over PostgreSQL, custom MCP servers, and evaluation sets to refine agents on quality, accuracy and safety.",
    },
    {
      question: "Do you work remotely with US teams, and in which time zone?",
      answer:
        "Yes. I am based in Lima, Peru, EST-aligned. At ManpowerGroup I worked remotely for a US company (Wisconsin) in a distributed team of 10 across the US, India, Mexico, and Peru, with daily collaboration and standups in English.",
    },
    {
      question: "How good is your English?",
      answer:
        "English (C1). I work daily in English with US-based teams. Spanish is my native language and my Portuguese is professional.",
    },
    {
      question: "What is your main stack?",
      answer:
        "TypeScript and Node.js (Nest.js, Express), Python with FastAPI and Pydantic, React and Next.js, PostgreSQL and Redis. On the AI side: tool/function calling, RAG, MCP, the OpenAI and Anthropic APIs, and OpenRouter.",
    },
    {
      question: "What roles are you open to?",
      answer:
        "AI Engineer, Applied AI / LLM Applications Engineer and Senior Full-Stack (AI) roles, remote with US companies or in Lima.",
    },
    {
      question: "How can I contact you?",
      answer:
        "Email richard@rodasridar.dev or message me on LinkedIn at linkedin.com/in/rodasridar.",
    },
  ],
  languages: "Spanish (native) · English (C1) · Portuguese (professional)",
  education:
    "Systems Engineering, Universidad Peruana de Ciencias Aplicadas (2023) · Informatics, CIBERTEC (2022)",
  certifications:
    "Python Data Analytics by Meta · Agile Software Development · Artificial Intelligence Fundamentals",
  ui: {
    nav: {
      appliedAi: "Applied AI",
      experience: "Experience",
      skills: "Skills",
      projects: "Projects",
      faq: "FAQ",
      contact: "Contact",
      downloadCv: "Download CV",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      languageSwitch: "Language",
      mainNav: "Main",
    },
    hero: {
      headline:
        "I build LLM products end to end: agents, RAG and the production stack around them.",
      getInTouch: "Get in touch",
      introLabel: "Introduction",
    },
    sections: {
      glance: "At a glance",
      appliedAi: "Applied AI",
      experience: "Experience",
      skills: "Skills",
      projects: "Things I've built",
      faq: "Questions recruiters ask",
      contact: "Contact",
    },
    footer: {
      heading:
        "Open to AI Engineer, Applied AI and Senior Full-Stack (AI) roles, remote with US companies.",
      subhead:
        "If you are building with LLMs or agents and need someone who ships the whole stack, write to me.",
      languagesLabel: "Languages",
      educationLabel: "Education",
      certificationsLabel: "Certifications",
    },
    common: {
      stackLabel: "Stack",
      pipelineLabel: "Pipeline",
    },
  },
};

const es: Content = {
  profile: {
    name: "Richard Rodas",
    role: "Ingeniero Full-Stack Senior · Aplicaciones de IA/LLM",
    location: "Lima, Perú · Remoto para equipos de EE. UU. (zona horaria EST)",
    email: "richard@rodasridar.dev",
    linkedin: "https://linkedin.com/in/rodasridar",
    github: "https://github.com/rodasridar",
    x: "https://x.com/rodasridar",
    cvPath: "/Richard-Rodas-CV-ES.pdf",
    summary:
      "Ingeniero Full-Stack Senior que construye productos con LLM de punta a punta: agentes con tool calling, recuperación (RAG), integraciones MCP y el backend, el frontend y la observabilidad de producción que los rodean. Más de 5 años entregando software para bancos de primer nivel en Perú y México y para la plataforma global de talento con IA de ManpowerGroup (más de 100K usuarios).",
    availability:
      "Disponible para roles de AI Engineer, Applied AI / LLM Applications Engineer y Senior Full-Stack (AI), remoto con empresas de EE. UU. o en Lima. Vivo en Lima, Perú (zona horaria EST).",
    description:
      "Ingeniero Full-Stack Senior en Lima, Perú, que construye aplicaciones con LLM: agentes con tool calling, RAG y servidores MCP, más el stack de producción en TypeScript y Python. Remoto para equipos de EE. UU.",
  },
  metrics: [
    {
      value: "~90%",
      label: "menos filtrado manual",
      context: "Matching de candidatos con IA, ManpowerGroup",
    },
    {
      value: "~60%",
      label: "procesamiento de transacciones más rápido",
      context: "Firma digital biométrica, Globant",
    },
    {
      value: "~60%",
      label: "menos vulnerabilidades de seguridad",
      context: "SSO corporativo, ADEX",
    },
  ],
  glance: [
    {
      label: "Rol",
      value: "Ingeniero Full-Stack Senior, aplicaciones de IA/LLM",
    },
    {
      label: "Enfoque",
      value:
        "Agentes con LLM y tool calling, RAG, servidores MCP, evals y el stack de producción que los rodea",
    },
    {
      label: "Experiencia",
      value: "Más de 5 años entregando software en producción",
    },
    { label: "Ubicación", value: "Lima, Perú (zona horaria EST)" },
    {
      label: "Disponibilidad",
      value:
        "Disponible para roles de AI Engineer, Applied AI / LLM Applications Engineer y Senior Full-Stack (AI), remoto con empresas de EE. UU. o en Lima",
    },
    {
      label: "Idiomas",
      value: "Español (nativo), inglés (C1), portugués (profesional)",
    },
    { label: "Contacto", value: "richard@rodasridar.dev" },
  ],
  appliedAi: [
    {
      title: "Agentes de IA en WhatsApp",
      description:
        "Opero agentes de IA en producción en WhatsApp para negocios reales. Agendan citas y gestionan los seguimientos de pago de punta a punta, con tool/function calling, integraciones con Google Calendar y traspaso a una persona.",
      stack: [
        "Node.js",
        "Webhooks",
        "Redis",
        "PostgreSQL",
        "Tool calling",
        "Google Calendar",
      ],
    },
    {
      title: "RAG sobre PostgreSQL",
      description:
        "Recuperación de información sobre PostgreSQL, con varios proveedores de LLM enrutados a través de OpenRouter.",
      stack: ["RAG", "PostgreSQL", "OpenRouter"],
    },
    {
      title: "Servidores MCP a medida",
      description:
        "Construyo servidores MCP que conectan los LLM con herramientas y datos internos.",
      stack: ["MCP", "Tool calling"],
    },
    {
      title: "Iteración guiada por evals",
      description:
        "Uso conjuntos de evaluación para refinar los agentes en calidad, precisión y seguridad.",
      stack: ["Evals", "Prompt engineering"],
    },
  ],
  experience: [
    {
      period: "mar 2026 – ago 2026",
      role: "Desarrollador Full Stack Senior",
      company: "ManpowerGroup",
      workMode: "Remoto, empresa de EE. UU. (Wisconsin)",
      context:
        "Suite global de adquisición de talento con IA usada por más de 100K reclutadores",
      achievements: [
        "Construí el módulo Candidate Match (Angular 21 + TypeScript), la función central de matching con IA que procesa lotes de hasta 1,000 candidatos por corrida y reduce el filtrado manual en ~90%. Integré servicios de terceros (Vyndly) contra un backend en Nest.js.",
        "Desarrollé una plataforma de blog y contenido para toda la organización (100K+ usuarios): más de 20 interfaces en 4 módulos, del diseño a producción.",
        "Integré microservicios REST (Nest.js) en el monorepo Nx, conectando los módulos de Angular con los servicios de backend.",
        "Automaticé flujos repetitivos de creación de contenido con skills de IA reutilizables, ahorrando ~4 horas por semana y estandarizando la producción entre equipos.",
        "Trabajé en un equipo distribuido de 10 personas entre EE. UU., India, México y Perú, con colaboración diaria y standups en inglés.",
      ],
      tech: [
        "Angular 21",
        "TypeScript",
        "NgRx",
        "PrimeNG",
        "Nx",
        "Jest",
        "Cypress",
        "Nest.js",
        "Node.js",
        "Azure DevOps",
      ],
    },
    {
      period: "abr 2025 – mar 2026",
      role: "Desarrollador Full Stack Senior",
      company: "Globant",
      context:
        "Plataforma de sucursal de alta seguridad para agentes de un banco líder de la región",
      achievements: [
        "Construí el frontend de un flujo de firma digital biométrica (tarjeta + biometría) para firmar contratos bancarios, reduciendo en ~60% el tiempo de procesamiento de transacciones de los agentes.",
        "Lideré el frontend de la migración de Angular 14 a 16 manteniendo la plataforma en producción.",
        "Desarrollé interfaces seguras para operaciones bancarias sensibles bajo estrictos requisitos de seguridad y cumplimiento.",
        "Aporté APIs REST de backend (Nest.js, TypeScript) dentro de una arquitectura de microservicios, tomando responsabilidad más allá de la UI en Angular.",
      ],
      tech: [
        "Angular 14/16",
        "TypeScript",
        "NgRx",
        "RxJS",
        "Nest.js",
        "Node.js",
        "PostgreSQL",
        "AWS Lambda",
        "Micro-frontends",
      ],
    },
    {
      period: "may 2024 – abr 2025",
      role: "Desarrollador Full Stack",
      company: "Globant",
      context:
        "Producto digital de cambio de divisas con tipos preferenciales en un banco líder de la región",
      achievements: [
        "Construí interfaces para el flujo de cambio de divisas dentro de una arquitectura de micro-frontends (Angular + React), usando NgRx/Redux y RxJS para el manejo de estado.",
        "Ejecuté la migración de Angular 13 a 16 e implementé protección con token XSRF contra ataques CSRF.",
        "Instrumenté los flujos clave con GA4 y Adobe Analytics para el seguimiento de producto y conversión.",
        "Aporté APIs REST de backend (Nest.js, TypeScript) dentro de una arquitectura de microservicios.",
      ],
      tech: [
        "Angular 13/16",
        "TypeScript",
        "NgRx",
        "RxJS",
        "React",
        "Nest.js",
        "Node.js",
        "PostgreSQL",
        "Micro-frontends",
        "GA4",
      ],
    },
    {
      period: "nov 2023 – may 2024",
      role: "Desarrollador Full Stack Semi-Senior",
      company: "Social Capital Group",
      context:
        "Plataformas internas de negocio, con responsabilidad de punta a punta, de la UI a la base de datos",
      achievements: [
        "Desarrollé y optimicé microservicios de backend (Nest.js) y el frontend en Angular dentro de una arquitectura de micro-frontends.",
        "Diseñé y optimicé bases de datos MySQL y capas de acceso a datos.",
        "Implementé pipelines de CI/CD y apoyé los despliegues en AWS (S3, Lambda, RDS).",
      ],
      tech: [
        "Angular",
        "TypeScript",
        "NgRx",
        "Tailwind CSS",
        "Nest.js",
        "Node.js",
        "Docker",
        "AWS",
        "MySQL",
        "Micro-frontends",
      ],
    },
    {
      period: "jul 2023 – sep 2023",
      role: "Desarrollador Full Stack Semi-Senior",
      company: "T-ID Solutions",
      context:
        "Soluciones de identificación vehicular para el grupo alemán TÖNNJES",
      achievements: [
        "Migré un monolito legado de ASP.NET + Angular a una arquitectura de microservicios (backend en Nest.js, micro-frontends en Angular y React), mejorando el rendimiento de la aplicación en ~50%.",
        "Realicé pruebas de integración y di soporte a incidentes técnicos escalados.",
      ],
      tech: [
        "Angular",
        "React",
        "TypeScript",
        "NgRx",
        "Nest.js",
        "Node.js",
        "PostgreSQL",
        "MongoDB",
        "Azure DevOps",
        "Docker",
      ],
    },
    {
      period: "ago 2022 – jul 2023",
      role: "Desarrollador Full Stack Semi-Senior",
      company: "ADEX",
      context:
        "Aplicaciones web internas para la principal asociación de exportadores del Perú",
      achievements: [
        "Diseñé y construí un Single Sign-On corporativo (Angular + Nest.js) que centralizó el acceso de los empleados, con una auditoría de seguridad que midió ~60% menos vulnerabilidades.",
        "Entregué dashboards, filtros avanzados y mejoras de búsqueda en los módulos de gestión en sprints ágiles.",
        "Construí componentes, pruebas y refactorizaciones en React para un sistema interno de gestión de OKR.",
      ],
      tech: [
        "React",
        "Angular",
        "TypeScript",
        "NgRx",
        "Tailwind CSS",
        "Nest.js",
        "Node.js",
        "MySQL",
        "AWS",
        "Figma",
      ],
    },
    {
      period: "jul 2021 – jun 2022",
      role: "Desarrollador Full Stack Junior",
      company: "Vida Software",
      context:
        "Plataforma SaaS multi-tenant de analítica de datos de negocio con Power BI embebido",
      achievements: [
        "Construí funcionalidades de frontend (Angular) y servicios de backend (Node.js/Express) que impulsaban la plataforma SaaS multi-tenant.",
        "Diseñé y gestioné la capa de PostgreSQL que soportaba los modelos de datos y reportes de cada cliente.",
        "Integré dashboards de Power BI para que cada cliente pudiera visualizar sus propios datos de negocio.",
      ],
      tech: [
        "Node.js",
        "Express",
        "Angular",
        "TypeScript",
        "NgRx",
        "PostgreSQL",
        "REST APIs",
      ],
    },
  ],
  skillGroups: [
    {
      title: "IA y LLM",
      items: [
        "Tool/function calling",
        "RAG",
        "MCP",
        "Prompt engineering",
        "Evals",
        "OpenAI API",
        "Anthropic API",
        "OpenRouter",
        "whisper.cpp",
        "TimesFM",
      ],
    },
    {
      title: "Frontend",
      items: [
        "TypeScript",
        "React",
        "Next.js",
        "Angular",
        "RxJS",
        "NgRx",
        "Micro-frontends",
        "Tailwind CSS",
        "PrimeNG",
      ],
    },
    {
      title: "Backend y Datos",
      items: [
        "Node.js",
        "Nest.js",
        "Express",
        "Python",
        "FastAPI",
        "Pydantic",
        "Prisma",
        "PostgreSQL",
        "Redis",
        "MySQL",
      ],
    },
    {
      title: "Cloud, DevOps y Testing",
      items: [
        "AWS",
        "Azure DevOps",
        "Docker",
        "CI/CD",
        "Nx",
        "Git",
        "Jest",
        "Cypress",
        "Axiom",
      ],
    },
  ],
  projects: [
    {
      name: "4Castly",
      role: "Fundador",
      description:
        "Un SaaS multi-tenant de forecasting. React y FastAPI/Pydantic sobre PostgreSQL, TimesFM para los pronósticos, un LLM que normaliza los datos de ventas cargados y una interfaz de chat sobre los resultados.",
      tech: ["React", "FastAPI", "Pydantic", "PostgreSQL", "TimesFM", "LLMs"],
    },
    {
      name: "Hermes",
      description:
        "Un pipeline de desarrollo controlado por voz, con una cola FIFO y un sistema de seguridad de dos capas.",
      steps: [
        "Nota de voz en Telegram",
        "Transcripción local con whisper.cpp",
        "Ejecución de Claude Code sin interfaz",
        "Resumen de vuelta en voz",
      ],
      tech: ["Telegram", "whisper.cpp", "Claude Code"],
    },
    {
      name: "Magrolabs",
      description:
        "Construí solo todo el stack de producción: una API en Node/Express/Prisma, un storefront en Next.js, webhooks de pago y observabilidad con Axiom. Una revisión de seguridad asistida por IA con Claude Code encontró y corrigió 9 vulnerabilidades con 4 causas raíz.",
      tech: ["Next.js", "Node.js", "Express", "Prisma", "PostgreSQL", "Axiom"],
    },
  ],
  faq: [
    {
      question: "¿Qué tipo de trabajo con IA haces?",
      answer:
        "Construyo productos con LLM de punta a punta. Eso incluye agentes de IA en producción en WhatsApp con tool calling y traspaso a una persona, RAG sobre PostgreSQL, servidores MCP a medida y conjuntos de evaluación para refinar los agentes en calidad, precisión y seguridad.",
    },
    {
      question:
        "¿Trabajas en remoto con equipos de EE. UU. y en qué zona horaria?",
      answer:
        "Sí. Vivo en Lima, Perú, en zona horaria EST. En ManpowerGroup trabajé en remoto para una empresa de EE. UU. (Wisconsin), en un equipo distribuido de 10 personas entre EE. UU., India, México y Perú, con colaboración diaria y standups en inglés.",
    },
    {
      question: "¿Qué tan bueno es tu inglés?",
      answer:
        "Inglés C1. Trabajo a diario en inglés con equipos de EE. UU. El español es mi lengua nativa y mi portugués es profesional.",
    },
    {
      question: "¿Cuál es tu stack principal?",
      answer:
        "TypeScript y Node.js (Nest.js, Express), Python con FastAPI y Pydantic, React y Next.js, PostgreSQL y Redis. En IA: tool/function calling, RAG, MCP, las APIs de OpenAI y Anthropic, y OpenRouter.",
    },
    {
      question: "¿Para qué roles estás disponible?",
      answer:
        "AI Engineer, Applied AI / LLM Applications Engineer y Senior Full-Stack (AI), remoto con empresas de EE. UU. o en Lima.",
    },
    {
      question: "¿Cómo puedo contactarte?",
      answer:
        "Escríbeme a richard@rodasridar.dev o por LinkedIn en linkedin.com/in/rodasridar.",
    },
  ],
  languages: "Español (nativo) · Inglés (C1) · Portugués (profesional)",
  education:
    "Ingeniería de Sistemas, Universidad Peruana de Ciencias Aplicadas (2023) · Informática, CIBERTEC (2022)",
  certifications:
    "Python Data Analytics por Meta · Desarrollo de Software Ágil · Fundamentos de Inteligencia Artificial",
  ui: {
    nav: {
      appliedAi: "IA aplicada",
      experience: "Experiencia",
      skills: "Skills",
      projects: "Proyectos",
      faq: "Preguntas",
      contact: "Contacto",
      downloadCv: "Descargar CV",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      languageSwitch: "Idioma",
      mainNav: "Principal",
    },
    hero: {
      headline:
        "Construyo productos con LLM de punta a punta: agentes, RAG y el stack de producción que los rodea.",
      getInTouch: "Conversemos",
      introLabel: "Introducción",
    },
    sections: {
      glance: "De un vistazo",
      appliedAi: "IA aplicada",
      experience: "Experiencia",
      skills: "Skills",
      projects: "Lo que he construido",
      faq: "Preguntas frecuentes de reclutadores",
      contact: "Contacto",
    },
    footer: {
      heading:
        "Disponible para roles de AI Engineer, Applied AI y Senior Full-Stack (AI), remoto con empresas de EE. UU.",
      subhead:
        "Si estás construyendo con LLM o agentes y necesitas a alguien que entregue todo el stack, escríbeme.",
      languagesLabel: "Idiomas",
      educationLabel: "Educación",
      certificationsLabel: "Certificaciones",
    },
    common: {
      stackLabel: "Stack",
      pipelineLabel: "Pipeline",
    },
  },
};

export const content: Record<Locale, Content> = { en, es };

export const navHrefs = {
  appliedAi: "#applied-ai",
  experience: "#experience",
  skills: "#skills",
  projects: "#projects",
  faq: "#faq",
  contact: "#contact",
} as const;
