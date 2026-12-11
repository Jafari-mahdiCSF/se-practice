import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

const FACES = [
  "rotateY(0deg) translateZ(var(--h))",
  "rotateY(90deg) translateZ(var(--h))",
  "rotateY(180deg) translateZ(var(--h))",
  "rotateY(-90deg) translateZ(var(--h))",
  "rotateX(90deg) translateZ(var(--h))",
  "rotateX(-90deg) translateZ(var(--h))",
];

/** Abstract 3D identity: a wireframe code-cube inside orbiting rings, tilting toward the pointer. */
export function HeroObject() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [18, -18]), { stiffness: 60, damping: 18 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-22, 22]), { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, mx, my]);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px] [container-type:inline-size] [perspective:1200px]" aria-hidden="true">
      <motion.div className="bg-glow absolute inset-0" animate={reduce ? {} : { scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={{ rotateX: rx, rotateY: ry }}>
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute inset-[6%] rounded-full border border-foreground/15 [transform-style:preserve-3d]"
            style={{ rotateX: 70, rotateY: i * 60 }}
            animate={reduce ? {} : { rotateZ: 360 }}
            transition={{ duration: 24 + i * 8, repeat: Infinity, ease: "linear" }}
          >
            <span className="absolute -top-1 left-1/2 size-2 rounded-full bg-primary shadow-[0_0_20px_var(--primary)]" />
          </motion.div>
        ))}
        <div className="absolute left-1/2 top-1/2 [--h:23cqw] [transform-style:preserve-3d]">
          <div className="animate-spin-3d [transform-style:preserve-3d]">
            {FACES.map((tf, i) => (
              <div
                key={tf}
                className="absolute -left-[var(--h)] -top-[var(--h)] flex size-[calc(var(--h)*2)] flex-col justify-between border border-primary/50 bg-background/30 p-3 font-mono text-[10px] text-primary/80 backdrop-blur-[2px]"
                style={{ transform: tf }}
              >
                <span>{["</>", "{ }", "=>", "SQL", "API", "UI"][i]}</span>
                <span className="grain absolute inset-0 opacity-60" />
                <span className="self-end text-muted-foreground">0{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute left-1/2 top-1/2 size-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_60px_10px_var(--primary)] [transform:translateZ(0)]" />
      </motion.div>
    </div>
  );
}
