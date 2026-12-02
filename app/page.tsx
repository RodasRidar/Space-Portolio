import Hero from "@/components/main/Hero";
import AtAGlance from "@/components/main/AtAGlance";
import AppliedAI from "@/components/main/AppliedAI";
import Experience from "@/components/main/Experience";
import Skills from "@/components/main/Skills";
import Projects from "@/components/main/Projects";
import FAQ from "@/components/main/FAQ";
import Footer from "@/components/main/Footer";

export default function Home() {
  return (
    <>
      <main id="top" className="mx-auto w-full max-w-5xl px-6">
        <Hero />
        <AtAGlance />
        <AppliedAI />
        <Experience />
        <Skills />
        <Projects />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
