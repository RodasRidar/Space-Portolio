import { ImageResponse } from "next/server";
import type { Locale } from "@/constants";

export const OG_SIZE = { width: 1200, height: 630 };

const copy: Record<Locale, { role: string; focus: string }> = {
  en: {
    role: "Senior Full-Stack Engineer",
    focus: "AI/LLM Applications",
  },
  es: {
    role: "Ingeniero Full-Stack Senior",
    focus: "Aplicaciones de IA/LLM",
  },
};

/** Social card: DESIGN.md tokens (primary #17171c, coral #ff7759). */
export function renderOgImage(locale: Locale) {
  const { role, focus } = copy[locale];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#17171c",
          color: "#ffffff",
          padding: "72px 80px",
        }}
      >
        <div style={{ fontSize: 28, color: "#ff7759", letterSpacing: 1 }}>
          rodasridar.dev
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, lineHeight: 1.05, letterSpacing: -3 }}>
            Richard Rodas
          </div>
          <div style={{ marginTop: 28, fontSize: 48, color: "#d9d9dd" }}>
            {role}
          </div>
          <div style={{ marginTop: 8, fontSize: 48, color: "#ffffff" }}>
            {focus}
          </div>
        </div>
        <div style={{ fontSize: 26, color: "#93939f" }}>
          Lima, Peru
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
