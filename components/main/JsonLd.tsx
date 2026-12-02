import type { Locale } from "@/constants";
import { buildJsonLd } from "@/lib/jsonld";

/** Server-rendered JSON-LD. `<` is escaped so content cannot close the tag. */
export default function JsonLd({ locale }: { locale: Locale }) {
  const json = JSON.stringify(buildJsonLd(locale)).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
