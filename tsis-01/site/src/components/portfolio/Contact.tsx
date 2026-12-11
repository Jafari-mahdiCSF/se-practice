import { useState, type FormEvent } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { useI18n } from "./i18n";
import { LinkOrSoon } from "./LinkOrSoon";
import { Reveal, SectionLabel, SplitWords } from "./Reveal";
import { SECTIONS } from "./Nav";
import { profile } from "@/content/profile";
import {
  createMailtoHref,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from "./contactValidation";

export function Contact() {
  const { t } = useI18n();
  const [values, setValues] = useState<ContactValues>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState("");

  const updateValue = (field: keyof ContactValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatus("");
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus(t.contact.emailFallback);
    window.location.href = createMailtoHref(profile.email, values);
  };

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
          <Reveal>
            <p className="max-w-md text-lg text-muted-foreground">{t.contact.text}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} noValidate className="space-y-4 md:justify-self-end">
              <h3 className="text-xl font-medium">{t.contact.formTitle}</h3>
              <div>
                <label htmlFor="contact-name" className="mb-1 block text-sm">
                  {t.contact.name}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  maxLength={99}
                  value={values.name}
                  onChange={(event) => updateValue("name", event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className="min-h-11 w-full border border-border bg-background px-3"
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1 text-sm text-destructive" role="alert">
                    {t.contact.validation[errors.name]}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-1 block text-sm">
                  {t.contact.email}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  value={values.email}
                  onChange={(event) => updateValue("email", event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  className="min-h-11 w-full border border-border bg-background px-3"
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    className="mt-1 text-sm text-destructive"
                    role="alert"
                  >
                    {t.contact.validation[errors.email]}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-1 block text-sm">
                  {t.contact.message}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  maxLength={1999}
                  value={values.message}
                  onChange={(event) => updateValue("message", event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className="w-full border border-border bg-background px-3 py-2"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1 text-sm text-destructive"
                    role="alert"
                  >
                    {t.contact.validation[errors.message]}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="inline-flex min-h-11 items-center gap-2 border border-border px-4 transition-colors hover:border-primary hover:text-primary"
              >
                {t.contact.send} <ArrowUpRight className="size-4" aria-hidden="true" />
              </button>
              <p aria-live="polite" className="text-sm text-muted-foreground">
                {status}
              </p>
            </form>
          </Reveal>
        </div>
        <Reveal className="mt-20 grid border-t border-border sm:grid-cols-3">
          <div className="border-b border-border py-6 sm:border-b-0 sm:border-r sm:pr-6">
            <p className="mb-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {t.contact.email}
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="inline-block break-all py-1 text-lg transition-colors hover:text-primary"
            >
              {profile.email}
            </a>
          </div>
          <div className="border-b border-border py-6 sm:border-b-0 sm:border-r sm:px-6">
            <p className="mb-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              GitHub
            </p>
            <LinkOrSoon
              href={profile.github}
              label="GitHub"
              soon={t.projects.soon}
              className="text-lg"
            />
          </div>
          <div className="py-6 sm:pl-6">
            <p className="mb-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              LinkedIn
            </p>
            <LinkOrSoon
              href={profile.linkedin}
              label="LinkedIn"
              soon={t.projects.soon}
              className="text-lg"
            />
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
        <p>
          © {new Date().getFullYear()} Mahdi Jafari. {t.footer.rights}
        </p>
        <nav aria-label={t.nav.footer}>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="inline-block py-1 transition-colors hover:text-foreground"
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#top" className="group inline-flex items-center gap-2 py-1 hover:text-foreground">
          {t.footer.top}{" "}
          <ArrowUp className="size-4 transition-transform group-hover:-translate-y-1" />
        </a>
      </div>
    </footer>
  );
}
