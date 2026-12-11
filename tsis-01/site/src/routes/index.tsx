import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { I18nProvider, useI18n } from "@/components/portfolio/i18n";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Education } from "@/components/portfolio/Education";
import { Contact, Footer } from "@/components/portfolio/Contact";

const title = "Mahdi Jafari — Full-Stack Developer";
const description = "Portfolio of Mahdi Jafari, full-stack developer and IT student at KBTU in Almaty, Kazakhstan.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Page() {
  const { lang } = useI18n();
  return (
    <>
      <Nav />
      <motion.main key={lang} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </motion.main>
      <Footer />
    </>
  );
}

function Index() {
  return (
    <I18nProvider>
      <Page />
    </I18nProvider>
  );
}
