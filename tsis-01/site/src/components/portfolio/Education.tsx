import { motion } from "motion/react";
import { useI18n } from "./i18n";
import { Reveal, SectionLabel } from "./Reveal";

export function Education() {
  const { t } = useI18n();
  const e = t.education;
  return (
    <section id="education" className="scroll-mt-20 border-t border-border bg-secondary/30 py-24 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionLabel index="04">{e.label}</SectionLabel>
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="text-5xl font-medium tracking-[-0.04em] md:text-6xl">{e.title}</h2>
          </Reveal>
          <div className="relative lg:col-span-8">
            <motion.div className="absolute left-0 top-0 h-full w-px origin-top bg-primary" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: "easeOut" }} />
            <Reveal className="pl-8 md:pl-14">
              <span className="absolute -left-[5px] top-2 size-[11px] rounded-full border-2 border-primary bg-background" />
              <p className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <span className="size-1.5 rounded-full bg-accent" /> {e.status}
              </p>
              <p className="text-[clamp(4rem,14vw,10rem)] font-semibold leading-none tracking-[-0.06em] text-foreground/10">{e.short}</p>
              <h3 className="-mt-4 text-3xl font-medium tracking-tight md:-mt-8 md:text-4xl">{e.institution}</h3>
              <dl className="mt-10 grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{e.fieldLabel}</dt>
                  <dd className="mt-1 text-lg">{e.field}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{e.locationLabel}</dt>
                  <dd className="mt-1 text-lg">{e.location}</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
