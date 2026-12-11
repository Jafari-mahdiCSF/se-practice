# Mahdi Jafari — personal portfolio

A one-page, three-language portfolio built with React, TypeScript, Vite and Tailwind CSS. This is a static client-side site; it does not use a server, database, analytics, or a contact-form backend.

## Run locally

```powershell
bun install
bun run dev
```

## Verify and build

```powershell
bun run test
bun run lint
bun run typecheck
bun run build
bun run preview
```

The production files are written to `dist/`. For static hosting, upload the **contents** of `dist/` to the host's document root. This project has not been deployed as part of this source tree; use the TSIS report for the verified live URL and deployment evidence when available.

## Implementation notes

- `src/App.tsx` composes the sections and shared navigation.
- `src/content/translations.ts` is the typed English, Russian and Kazakh UI dictionary. Check each translation with the author before release.
- `src/content/profile.ts` contains the public links and project technology labels.
- `src/components/portfolio/contactValidation.ts` validates the contact form. A valid submission opens a prefilled `mailto:` message in the visitor's email application; this site does not send or store the form contents.
- Project visuals are illustrative CSS previews, not live applications or product screenshots. JobMatch AI is explicitly a concept, not a built project.
