import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useI18n } from "./i18n";
import { HeroObject } from "./HeroObject";
import { LinkOrSoon } from "./LinkOrSoon";
import { SplitWords } from "./Reveal";
import { profile } from "@/content/profile";

export function Hero() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 60]);
  const fade = useTransform(scrollY, [0, 600], [1, 0.2]);
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section id="top" className="portfolio-hero relative flex min-h-svh flex-col overflow-hidden">
      <div className="grain pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="hero-grid relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-4 px-5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-6 md:px-10">
        <div className="hero-copy min-w-0">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="mb-5 inline-flex max-w-full items-center gap-3 border border-border px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground sm:text-xs">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {t.hero.status}
          </motion.div>
          <h1 className="hero-headline font-medium leading-[1.02] tracking-[-0.04em]">
            {t.hero.headline.map((line, i) => (
              <span key={line} className={i === 2 ? "block text-primary" : "block"}>
                <SplitWords text={line} delay={0.15 + i * 0.15} onMount />
              </span>
            ))}
          </h1>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7, ease }} className="hero-intro mt-5 grid gap-3 border-t border-border pt-4 xl:grid-cols-[auto_minmax(0,1fr)] xl:gap-6">
            <div>
              <p className="text-lg font-medium">Mahdi Jafari</p>
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{t.hero.role}</p>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground lg:text-base">{t.hero.description}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.85, ease }} className="mt-5 flex flex-wrap items-center gap-2 text-sm sm:gap-3">
            <a href="#projects" className="group relative inline-flex min-h-11 items-center gap-2 overflow-hidden bg-primary px-3 font-medium text-primary-foreground sm:gap-3 sm:px-4">
              <span className="absolute inset-0 -translate-x-full bg-accent transition-transform duration-500 ease-out group-hover:translate-x-0" />
              <span className="relative">{t.hero.primary}</span>
              <ArrowRight className="relative size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="inline-flex min-h-11 items-center border border-border px-3 transition-colors hover:border-foreground sm:px-4">
              {t.hero.secondary}
            </a>
            <div className="flex w-full flex-wrap gap-5 pt-1 text-sm">
              <LinkOrSoon href={profile.github} label="GitHub" soon={t.projects.soon} />
              <LinkOrSoon href={profile.linkedin} label="LinkedIn" soon={t.projects.soon} />
            </div>
          </motion.div>
        </div>
        <motion.div style={{ y, opacity: fade }} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, delay: 0.3, ease }} className="hero-art w-full justify-self-center">
          <HeroObject />
        </motion.div>
      </div>
      <div className="relative mx-auto mt-5 hidden w-full max-w-7xl justify-between px-10 font-mono text-xs uppercase tracking-wider text-muted-foreground md:flex">
        <span>{t.hero.based}</span>
        <a href="#about" className="flex items-center gap-2 hover:text-foreground">
          {t.hero.scroll}
          <motion.span animate={reduce ? {} : { y: [0, 5, 0] }} transition={{ duration: 1.6, repeat: Infinity }}><ArrowDown className="size-3" /></motion.span>
        </a>
      </div>
    </section>
  );
}
