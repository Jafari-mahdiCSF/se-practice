import { motion } from "motion/react";
import { useI18n } from "./i18n";
import { Reveal, SectionLabel } from "./Reveal";
import { skills } from "@/content/profile";

export function Skills() {
  const { t } = useI18n();
  const groups = Object.keys(skills) as (keyof typeof skills)[];
  const all = groups.flatMap((g) => skills[g]);
  return (
    <section id="skills" className="scroll-mt-20 border-y border-border py-24 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionLabel index="02">{t.skills.label}</SectionLabel>
        <Reveal className="mb-16 grid gap-6 md:grid-cols-2 md:items-end">
          <h2 className="text-4xl font-medium tracking-[-0.04em] md:text-6xl">{t.skills.title}</h2>
          <p className="text-muted-foreground md:justify-self-end md:max-w-sm">{t.skills.note}</p>
        </Reveal>
        <div className="border-t border-border">
          {groups.map((g, gi) => (
            <Reveal key={g} delay={gi * 0.05} className="grid gap-4 border-b border-border py-8 md:grid-cols-[220px_1fr] md:py-10">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-primary">0{gi + 1}</span>
                <h3 className="font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">{t.skills.groups[g]}</h3>
              </div>
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {skills[g].map((s, i) => (
                  <motion.li
                    key={s}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.5 }}
                    className="group relative cursor-default text-2xl font-medium tracking-tight text-foreground/85 transition-colors hover:text-primary md:text-4xl"
                  >
                    <span className="inline-block transition-transform duration-300 group-hover:-translate-y-1 group-hover:skew-x-[-6deg]">{s}</span>
                    <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
                  </motion.li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="mt-20 overflow-hidden" aria-hidden="true">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-mono text-sm uppercase tracking-[0.3em] text-muted-foreground/50">
          {[...all, ...all].map((s, i) => (
            <span key={`${s}-${i}`} className="flex items-center gap-10">{s}<span className="text-primary">✦</span></span>
          ))}
        </div>
      </div>
    </section>
  );
}
