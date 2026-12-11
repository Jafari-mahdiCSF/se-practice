import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { useI18n } from "./i18n";
import { LANG_CODES, LOCALES } from "@/content/translations";
import { cn } from "@/lib/utils";

export const SECTIONS = ["about", "skills", "projects", "education", "contact"] as const;

function LangSwitch({ className }: { className?: string }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn(
        "relative flex items-center border border-border p-0.5 font-mono text-xs",
        className,
      )}
    >
      {LANG_CODES.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          lang={LOCALES[code].htmlLang}
          aria-pressed={lang === code}
          className={cn(
            "relative z-10 min-h-10 min-w-11 px-2 transition-colors",
            lang === code
              ? "text-primary-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {lang === code && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 -z-10 bg-primary"
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
            />
          )}
          {LOCALES[code].label}
        </button>
      ))}
    </div>
  );
}

export function Nav() {
  const { t } = useI18n();
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const controls = menuRef.current?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      const first = controls?.[0];
      const last = controls?.[controls.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-border bg-background/75 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <motion.div
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-primary"
        style={{ scaleX: progress }}
      />
      <nav
        aria-label={t.nav.main}
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-10"
      >
        <a href="#top" className="group font-semibold tracking-tight">
          MAHDI<span className="text-primary transition-colors group-hover:text-accent">.</span>
          JAFARI
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {SECTIONS.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={cn(
                  "relative px-4 py-2 text-sm transition-colors",
                  active === id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {t.nav[id]}
                {active === id && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-primary"
                  />
                )}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <LangSwitch className="hidden sm:flex" />
          <button
            ref={triggerRef}
            type="button"
            className="flex size-10 items-center justify-center border border-border lg:hidden"
            onClick={() => setOpen(true)}
            aria-label={t.nav.menu}
            aria-controls="mobile-menu"
            aria-expanded={open}
          >
            <Menu className="size-5" />
          </button>
        </div>
      </nav>

      <AnimatePresence onExitComplete={() => triggerRef.current?.focus()}>
        {open && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menu}
            className="fixed inset-0 z-50 flex h-dvh flex-col bg-background px-5 pb-8 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex h-16 items-center justify-between">
              <span className="font-semibold">
                MAHDI<span className="text-primary">.</span>JAFARI
              </span>
              <button
                ref={closeRef}
                type="button"
                className="flex size-10 items-center justify-center border border-border"
                onClick={() => setOpen(false)}
                aria-label={t.nav.close}
              >
                <X className="size-5" />
              </button>
            </div>
            <ul className="mt-10 flex flex-1 flex-col gap-2">
              {SECTIONS.map((id, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.6 }}
                >
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b border-border py-4 text-4xl font-medium tracking-tight"
                  >
                    <span className="font-mono text-xs text-primary">0{i + 1}</span>
                    {t.nav[id]}
                  </a>
                </motion.li>
              ))}
            </ul>
            <LangSwitch className="self-start" />
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
