import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { ReactNode } from "react";
import { useI18n } from "./i18n";
import { LinkOrSoon } from "./LinkOrSoon";
import { Reveal, SectionLabel } from "./Reveal";
import { JobmatchPreview, TaskflowPreview, VisionPreview } from "./ProjectPreviews";
import { projectLinks, projectTech } from "@/content/profile";
import { cn } from "@/lib/utils";

type Key = keyof typeof projectTech;

function TiltFrame({ children, className }: { children: ReactNode; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), { stiffness: 150, damping: 20 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), { stiffness: 150, damping: 20 });
  return (
    <div className="[perspective:1400px]">
      <motion.div
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          x.set((e.clientX - r.left) / r.width - 0.5);
          y.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerLeave={() => {
          x.set(0);
          y.set(0);
        }}
        style={{ rotateX: rx, rotateY: ry }}
        whileHover={{ scale: 1.015 }}
        className={cn(
          "group relative overflow-hidden border border-border bg-card transition-colors duration-500 hover:border-primary/50",
          className,
        )}
      >
        <div className="bg-glow pointer-events-none absolute -inset-1/2 opacity-0 transition-opacity duration-700 group-hover:opacity-50" />
        <div className="relative h-full">{children}</div>
      </motion.div>
    </div>
  );
}

function ProjectMeta({ id, num }: { id: Key; num: string }) {
  const { t } = useI18n();
  const p = t.projects.items[id];
  return (
    <div className="min-w-0">
      <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
        <span className="text-primary">{num}</span>
        <span>{p.tag}</span>
      </div>
      <h3 className="text-4xl font-medium tracking-[-0.04em] md:text-5xl">{p.title}</h3>
      <p className="mt-4 max-w-md text-muted-foreground">{p.description}</p>
      <ul
        className="mt-6 flex flex-wrap gap-2"
        aria-label={id === "jobmatch" ? t.projects.proposedStack : t.projects.stack}
      >
        {projectTech[id].map((s) => (
          <li key={s} className="border border-border px-3 py-1 font-mono text-xs">
            {s}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-6 text-sm">
        <LinkOrSoon href={projectLinks[id].live} label={t.projects.live} soon={t.projects.soon} />
        <LinkOrSoon href={projectLinks[id].repo} label={t.projects.repo} soon={t.projects.soon} />
      </div>
    </div>
  );
}

export function Projects() {
  const { t } = useI18n();
  return (
    <section id="projects" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 md:px-10 md:py-40">
      <SectionLabel index="03">{t.projects.label}</SectionLabel>
      <Reveal>
        <h2 className="mb-20 text-5xl font-medium tracking-[-0.04em] md:text-8xl">
          {t.projects.title}
        </h2>
      </Reveal>

      <div className="space-y-28 md:space-y-40">
        {/* 01 — preview left, text right */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <TiltFrame className="aspect-[4/3]">
              <TaskflowPreview />
            </TiltFrame>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-5">
            <ProjectMeta id="taskflow" num="01" />
          </Reveal>
        </div>

        {/* 02 — full-width screenshot, text below in columns */}
        <div>
          <Reveal>
            <TiltFrame className="aspect-[4/3] sm:aspect-[16/8]">
              <JobmatchPreview />
            </TiltFrame>
          </Reveal>
          <Reveal delay={0.15} className="mt-10">
            <ProjectMeta id="jobmatch" num="02" />
          </Reveal>
        </div>

        {/* 03 — text left, preview right, offset */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="order-2 lg:order-1 lg:col-span-5">
            <ProjectMeta id="vision" num="03" />
          </Reveal>
          <Reveal delay={0.15} className="order-1 lg:order-2 lg:col-span-7 lg:mt-24">
            <TiltFrame className="aspect-[4/3]">
              <VisionPreview />
            </TiltFrame>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
