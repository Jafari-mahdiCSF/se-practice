import { motion } from "motion/react";
import { useI18n } from "./i18n";

const cols = "rounded-[2px] border border-border bg-background/70";

/** Illustrative previews built in code — replace with real screenshots when available. */
export function TaskflowPreview() {
  const { t } = useI18n();
  const lanes = [
    [t.projects.mock.todo, 3],
    [t.projects.mock.doing, 2],
    [t.projects.mock.done, 4],
  ] as const;
  return (
    <div className="relative grid h-full grid-cols-3 gap-3 p-4 sm:p-6">
      <span className="absolute right-2 top-2 z-10 bg-background/90 px-2 py-1 font-mono text-[9px] uppercase text-muted-foreground">
        {t.projects.mock.preview}
      </span>
      {lanes.map(([name, n], li) => (
        <div key={name} className={`${cols} flex min-w-0 flex-col gap-2 p-2 sm:p-3`}>
          <p className="truncate font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            {name}
          </p>
          {Array.from({ length: n }).map((_, i) => (
            <motion.div
              key={i}
              className="space-y-1.5 border border-border bg-secondary p-2"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + li * 0.15 + i * 0.08 }}
            >
              <div className="h-1.5 w-4/5 bg-foreground/30" />
              <div className="h-1.5 w-1/2 bg-foreground/15" />
              {i === 0 && <div className={`h-1 w-6 ${li === 2 ? "bg-accent" : "bg-primary"}`} />}
            </motion.div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function JobmatchPreview() {
  const { t } = useI18n();
  return (
    <div className="relative flex h-full flex-col p-4 sm:p-8">
      <span className="absolute right-3 top-3 z-10 bg-background/90 px-2 py-1 font-mono text-[9px] uppercase text-muted-foreground">
        {t.projects.mock.preview}
      </span>
      <div className="mb-4 flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full bg-foreground/20" />
        ))}
        <span className="ml-3 h-4 flex-1 border border-border" />
      </div>
      <div className="grid flex-1 gap-4 sm:grid-cols-[1.4fr_1fr]">
        <div className={`${cols} space-y-2 p-4`}>
          <p className="mb-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            {t.projects.mock.resume}
          </p>
          <div className="h-3 w-1/2 bg-foreground/40" />
          {[90, 75, 85, 60, 80, 70].map((w, i) => (
            <motion.div
              key={i}
              className="h-1.5 origin-left bg-foreground/15"
              style={{ width: `${w}%` }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.08, duration: 0.6 }}
            />
          ))}
          <motion.div
            className="!mt-4 h-1.5 w-2/3 bg-primary/70"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
        <div className={`${cols} hidden space-y-3 p-4 sm:block`}>
          <p className="font-mono text-[10px] uppercase tracking-wider text-primary">
            ✦ {t.projects.mock.suggestions}
          </p>
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="space-y-1.5 border-l-2 border-primary pl-3"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + i * 0.2 }}
            >
              <div className="h-1.5 w-full bg-foreground/25" />
              <div className="h-1.5 w-3/5 bg-foreground/15" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function VisionPreview() {
  const { t } = useI18n();
  const faces = [
    { l: "12%", tp: "22%", ok: true },
    { l: "42%", tp: "38%", ok: false },
    { l: "70%", tp: "18%", ok: true },
  ];
  return (
    <div className="grain relative h-full overflow-hidden">
      <div className="animate-scan absolute inset-x-0 h-px bg-accent shadow-[0_0_16px_var(--accent)]" />
      {faces.map((f, i) => (
        <motion.div
          key={i}
          className={`absolute h-[42%] w-[20%] border-2 ${f.ok ? "border-accent" : "border-destructive"}`}
          style={{ left: f.l, top: f.tp }}
          initial={{ opacity: 0, scale: 1.3 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + i * 0.25, type: "spring", stiffness: 200, damping: 18 }}
        >
          <span
            className={`absolute -top-5 left-[-2px] whitespace-nowrap px-1 font-mono text-[9px] sm:text-[10px] ${f.ok ? "bg-accent text-accent-foreground" : "bg-destructive text-destructive-foreground"}`}
          >
            {f.ok ? t.projects.mock.mask : t.projects.mock.noMask}
          </span>
          <div className="absolute inset-[18%] rounded-full bg-foreground/10" />
        </motion.div>
      ))}
      <span className="absolute bottom-3 right-3 bg-background/90 px-2 py-1 font-mono text-[9px] uppercase text-muted-foreground">
        {t.projects.mock.preview}
      </span>
    </div>
  );
}
