import { ArrowUp, ArrowUpRight } from "lucide-react";
import { useI18n } from "./i18n";
import { LinkOrSoon } from "./LinkOrSoon";
import { Reveal, SectionLabel, SplitWords } from "./Reveal";
import { SECTIONS } from "./Nav";
import { profile } from "@/content/profile";

export function Contact() {
  const { t } = useI18n();
  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden border-t border-border">
      <div className="bg-glow pointer-events-none absolute -bottom-1/2 left-1/2 aspect-square w-[140%] -translate-x-1/2 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-40">
        <SectionLabel index="05">{t.contact.label}</SectionLabel>
        <h2 className="text-[clamp(2.6rem,8vw,7.5rem)] font-medium leading-[0.95] tracking-[-0.05em]">
          <SplitWords text={t.contact.title[0] ?? ""} className="block" />
          <SplitWords text={t.contact.title[1] ?? ""} className="block text-primary" delay={0.2} />
        </h2>
        <div className="mt-14 grid gap-10 md:grid-cols-2 md:items-end">
          <Reveal><p className="max-w-md text-lg text-muted-foreground">{t.contact.text}</p></Reveal>
          <Reveal delay={0.1} className="md:justify-self-end">
            <a href={`mailto:${profile.email}`} className="group relative inline-flex size-40 items-center justify-center rounded-full bg-primary text-center font-medium text-primary-foreground transition-transform duration-500 hover:scale-110 md:size-48">
              <span className="absolute inset-0 scale-0 rounded-full bg-accent transition-transform duration-500 group-hover:scale-100" />
              <span className="relative flex flex-col items-center gap-1 px-4">
                <ArrowUpRight className="size-6 transition-transform group-hover:rotate-45" />
                {t.contact.cta}
              </span>
            </a>
          </Reveal>
        </div>
        <Reveal className="mt-20 grid border-t border-border sm:grid-cols-3">
          <div className="border-b border-border py-6 sm:border-b-0 sm:border-r sm:pr-6">
            <p className="mb-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">{t.contact.email}</p>
            <a href={`mailto:${profile.email}`} className="break-all text-lg transition-colors hover:text-primary">{profile.email}</a>
          </div>
          <div className="border-b border-border py-6 sm:border-b-0 sm:border-r sm:px-6">
            <p className="mb-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">GitHub</p>
            <LinkOrSoon href={profile.github} label="GitHub" soon={t.projects.soon} className="text-lg" />
          </div>
          <div className="py-6 sm:pl-6">
            <p className="mb-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">LinkedIn</p>
            <LinkOrSoon href={profile.linkedin} label="LinkedIn" soon={t.projects.soon} className="text-lg" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-10">
        <p>© {new Date().getFullYear()} Mahdi Jafari. {t.footer.rights}</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {SECTIONS.map((id) => (
              <li key={id}><a href={`#${id}`} className="transition-colors hover:text-foreground">{t.nav[id]}</a></li>
            ))}
          </ul>
        </nav>
        <a href="#top" className="group inline-flex items-center gap-2 hover:text-foreground">
          {t.footer.top} <ArrowUp className="size-4 transition-transform group-hover:-translate-y-1" />
        </a>
      </div>
    </footer>
  );
}
