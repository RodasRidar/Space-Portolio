import { content, type Locale } from "@/constants";
import Hero from "@/components/main/Hero";
import AtAGlance from "@/components/main/AtAGlance";
import AppliedAI from "@/components/main/AppliedAI";
import Experience from "@/components/main/Experience";
import Skills from "@/components/main/Skills";
import Projects from "@/components/main/Projects";
import FAQ from "@/components/main/FAQ";
import Footer from "@/components/main/Footer";

export default function HomePage({ locale }: { locale: Locale }) {
  const t = content[locale];
  return (
    <>
      <main id="top" className="mx-auto w-full max-w-5xl px-6">
        <Hero t={t} />
        <AtAGlance t={t} />
        <AppliedAI t={t} />
        <Experience t={t} />
        <Skills t={t} />
        <Projects t={t} />
        <FAQ t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
