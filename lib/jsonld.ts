import { content, type Locale } from "@/constants";
import { SITE_NAME, SITE_URL, localeUrl, getSeoCopy } from "@/lib/site";

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const knowsAbout = [
  "Large language models",
  "AI agents",
  "Tool and function calling",
  "Retrieval-augmented generation",
  "Model Context Protocol",
  "Prompt engineering",
  "LLM evaluation",
  "TypeScript",
  "Python",
  "Node.js",
  "Nest.js",
  "FastAPI",
  "React",
  "Next.js",
  "Angular",
  "PostgreSQL",
  "Redis",
];

/** Single @graph: WebSite, ProfilePage (mainEntity Person) and FAQPage. */
export function buildJsonLd(locale: Locale) {
  const t = content[locale];
  const url = localeUrl(locale);
  const copy = getSeoCopy(locale);
  const inLanguage = locale;

  const person = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: t.profile.name,
    jobTitle: t.profile.role.split(" · ")[0],
    description: t.profile.description,
    url: SITE_URL,
    email: `mailto:${t.profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lima",
      addressCountry: "PE",
    },
    sameAs: [t.profile.linkedin, t.profile.github, t.profile.x],
    knowsAbout,
    knowsLanguage: ["en", "es", "pt"],
    hasOccupation: {
      "@type": "Occupation",
      name: t.profile.role.split(" · ")[0],
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Universidad Peruana de Ciencias Aplicadas",
        alternateName: "UPC",
      },
      {
        "@type": "EducationalOrganization",
        name: "CIBERTEC",
      },
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        description: getSeoCopy("en").description,
        inLanguage: ["en", "es"],
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}#profile`,
        url,
        name: copy.title,
        description: copy.description,
        inLanguage,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: person,
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        url,
        inLanguage,
        mainEntity: t.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}
