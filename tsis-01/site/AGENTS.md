# AGENTS.md — working agreement for this site

## Scope

`tsis-01/site/` is Mahdi Jafari's public, one-page, three-language portfolio. It is a **static**
React + TypeScript + Vite + Tailwind client-rendered site that is uploaded to a free InfinityFree
subdomain. Nothing else belongs here: no server routes, no database, no analytics, no cookies, no
backend contact endpoint, no paid service.

Public content allowed: name, role, education at KBTU, skills, project descriptions, a contact
e-mail and profile links the author approved. Never add a student ID, home address, phone number,
grades, documents, credentials or another person's data.

## Commands

Run from `tsis-01/site/`:

| Purpose | Command |
| --- | --- |
| Install dependencies | `bun install` |
| Development server | `bun run dev` |
| Unit and component tests | `bun run test` |
| Type check | `bun run typecheck` |
| Lint | `bun run lint` |
| Production build (what gets deployed) | `bun run build` → `dist/` |
| Preview the production build | `bun run preview` |
| Deploy | Upload the **contents** of `dist/` to the host's `htdocs` root over HTTPS. |

## Conventions

- `src/main.tsx` mounts `src/App.tsx`; compose page sections in `App.tsx` and reuse the shared
  components in `src/components/portfolio/`.
- All user-facing text — navigation, buttons, form validation messages, accessible names and page
  metadata — belongs in `src/content/translations.ts` for `en`, `ru` and `kk`. No hard-coded copy
  in components. Keep the dictionary keys and the `Dict` type aligned; `ru` and `kk` are typed
  against `Dict` so a missing key fails `bun run typecheck`.
- Kazakh is `kk` (never `kz`) and is written in Cyrillic; `document.documentElement.lang` must match
  the selected language. Files are UTF-8 without a BOM.
- Public profile data and project links belong in `src/content/profile.ts`. Use `null` when a URL is
  not real; never invent a destination, metric or live status.
- Semantic HTML first: one `main`, labelled `nav`/`footer`, real headings, `<img alt>` or
  `aria-hidden` decoration. Keyboard reachable, visible focus, 40 px minimum touch targets.
- The contact form validates in the browser only and builds a `mailto:` URL. Never send or persist
  form data.
- Label CSS-built project imagery as illustrative and never describe an unbuilt concept as a
  working product.
- Keep animations non-essential and honour `prefers-reduced-motion`.
- Commit messages start `tsis-01: CP<n>`; never commit `node_modules/`, `dist/`, `.env` or keys.

## Acceptance criteria

The site is done when all of these hold:

- **AC-01** the hero shows name, role, introduction and the two primary actions.
- **AC-02** every section link resolves to an existing `#section` target.
- **AC-03** switching EN/RU/KZ updates all visible strings, `document.title` and `<html lang>`
  without a page reload.
- **AC-04** no horizontal overflow at 320 / 768 / 1440 px and controls stay reachable.
- **AC-05** JobMatch AI is labelled a concept and no unbuilt project links out as live.
- **AC-06** the contact form blocks empty and invalid input with translated messages and never
  stores visitor data.

Definition of done for a change: `bun run typecheck`, `bun run test` and `bun run build` pass, the
three languages are complete, and the privacy rules above are respected.
- `src/main.tsx` mounts `src/App.tsx`; compose page sections in `App.tsx` and reuse shared UI components in `src/components/portfolio/`.
- All user-facing content, including accessible names, form errors, and page metadata, belongs in `src/content/translations.ts` for `en`, `ru`, and `kk`. Keep dictionary keys and types aligned.
- Public profile data and project links belong in `src/content/profile.ts`. Use `null` when a URL is not real; never invent a destination.
- The contact form validates in the browser and only builds a `mailto:` URL. Do not send or persist form data.
- Label CSS-built project imagery as illustrative, and do not describe an unbuilt concept as a working product.
- Keep animations non-essential and honor the reduced-motion preference.
