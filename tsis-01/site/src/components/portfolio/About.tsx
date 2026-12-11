import { useI18n } from "./i18n";
import { Reveal, SectionLabel, SplitWords } from "./Reveal";

export function About() {
  const { t } = useI18n();
  const facts = [
    [t.about.location, t.about.locationValue],
    [t.about.focus, t.about.focusValue],
    [t.about.study, t.about.studyValue],
  ] as const;
  return (
    <section id="about" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 md:px-10 md:py-40">
      <SectionLabel index="01">{t.about.label}</SectionLabel>
      <div className="grid gap-12 lg:grid-cols-12">
        <h2 className="text-5xl font-medium tracking-[-0.04em] md:text-7xl lg:col-span-5">
          <SplitWords text={t.about.title} />
        </h2>
        <div className="lg:col-span-7">
          <Reveal>
            <p className="text-2xl leading-snug tracking-tight md:text-3xl">{t.about.intro}</p>
          </Reveal>
          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            {[[t.about.approachTitle, t.about.approach], [t.about.interestTitle, t.about.interest]].map(([h, p], i) => (
              <Reveal key={h} delay={i * 0.1}>
                <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">{h}</h3>
                <p className="text-muted-foreground">{p}</p>
              </Reveal>
            ))}
          </div>
          <dl className="mt-14 border-t border-border">
            {facts.map(([k, v], i) => (
              <Reveal key={k} delay={i * 0.08} className="group grid grid-cols-[minmax(0,1fr)_auto] gap-4 border-b border-border py-5 transition-colors hover:bg-secondary/40 sm:grid-cols-[200px_1fr]">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{k}</dt>
                <dd className="text-right transition-transform duration-500 group-hover:translate-x-2 sm:text-left">{v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
