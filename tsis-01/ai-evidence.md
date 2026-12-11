# TSIS #01 — AI Evidence

The original Lovable prompt below was supplied by Mahdi. The generated source is the response;
the first output is preserved unchanged in `site/` at commit `249d91a`. Later exchanges will be
added from real planning, implementation, testing, debugging, refactoring and review work. No
prompt or response will be reconstructed from memory.

## Exchange 1

*Implementation — the first generated build*

| | |
| --- | --- |
| Phase | implementation |
| Tool and model | Lovable; exact model not displayed |
| Date | 2026-12-10 (source commit `c13c676`) |
| Context given | The complete user-authored prompt below; no repository map or additional files were provided in the prompt. |

### Prompt

```text
# Build a Premium Full-Stack Developer Portfolio — Mahdi Jafari

Create a complete, production-quality, responsive personal portfolio website for **Mahdi Jafari**, a full-stack web developer and IT student at KBTU (Kazakhstan-British Technical University), based in Almaty, Kazakhstan.

The website must feel like a professionally art-directed portfolio designed by an experienced product designer, not a generic AI-generated SaaS landing page.

## 1. Design Direction

Create a distinctive, modern, minimal, premium editorial aesthetic.

Design inspiration:
- High-end independent developer portfolios.
- Swiss editorial design and modern typography.
- Carefully composed layouts with strong visual hierarchy.
- Subtle motion and interactive details.
- A balance of technical sophistication and personal character.

Visual requirements:
- Use a sophisticated near-black background with warm off-white text and restrained accent colors.
- Use Space Grotesk or a similar distinctive typeface.
- Generous whitespace and intentional spacing.
- Strong typography with oversized headlines.
- Thin borders and subtle separators.
- Avoid excessive rounded cards.
- Avoid generic purple/blue gradients.
- Avoid repetitive bento grids.
- Avoid unnecessary icons and decorative elements.
- Avoid the typical AI-generated portfolio appearance.

The design should have its own visual identity.

## 2. Navigation

Create a minimal, sticky navigation bar containing:

- Personal wordmark: MAHDI JAFARI
- About
- Skills
- Projects
- Education
- Contact
- Language selector: EN / RU / KZ

On mobile, use a clean responsive navigation menu.

Navigation links must smoothly scroll to their respective sections.

## 3. Hero Section

This is the most important section. Make the first impression memorable.

Include:

- Small availability/status indicator.
- Large headline: "Building digital experiences that solve real problems."
- Name: Mahdi Jafari.
- Role: Full-Stack Developer.
- Short description explaining that I build modern web applications, interactive interfaces, and practical digital products.
- Primary CTA: Explore My Work.
- Secondary CTA: Get In Touch.
- GitHub and LinkedIn links.
- A distinctive visual element on the right side.

For the visual element, create an original interactive 3D-inspired developer identity: a minimal abstract digital object or futuristic geometric composition with subtle movement, depth and lighting.

Do not use a generic AI robot illustration.

The hero must have excellent composition on both desktop and mobile.

## 4. About Section

Section heading: "A little about me."

Write a concise, professional introduction:

"I'm Mahdi, a full-stack developer and IT student at KBTU in Almaty. I enjoy turning ideas into functional digital products, exploring modern web technologies, and solving engineering problems through clean, maintainable code."

Include:
- My approach to development.
- Interest in software engineering and building useful products.
- A small personal information layout.
- Location: Almaty, Kazakhstan.
- Current focus: Full-stack web development.

Do not invent personal achievements or professional experience.

## 5. Technical Skills

Create a visually interesting skills section grouped by category.

Frontend:
- HTML
- CSS
- JavaScript
- TypeScript
- React
- Next.js
- Tailwind CSS
- shadcn/ui

Backend:
- Node.js
- Python
- Django
- REST APIs

Database:
- PostgreSQL
- Prisma

Tools:
- Git
- GitHub
- VS Code
- Cursor
- Figma

Present skills using typography, subtle interactions, and organized groups rather than excessive cards or progress bars.

Only present these as technologies I work with or am learning, not as claims of expert-level proficiency.

## 6. Featured Projects

Create a visually impressive project showcase.

Use large project previews, varied layouts, and clear project descriptions.

Include these projects as initial editable placeholders:

PROJECT 01 — TaskFlow
Description: A collaborative task management application developed as a team project.
Technologies: Angular, Django, Python.
Include buttons for Live Demo and GitHub, but only link them when actual URLs are provided.

PROJECT 02 — JobMatch AI
Description: An AI-powered application designed to optimize resumes and improve job application workflows.
Technologies: Next.js, TypeScript, DeepSeek API.
Showcase the application with a large product screenshot placeholder.

PROJECT 03 — Computer Vision Project
Description: A face mask detection system developed using YOLOv8 and computer vision techniques.
Technologies: Python, YOLOv8, OpenCV.
Include a visual project preview.

Important:
- Make project previews visually prominent.
- Use different compositions for different projects.
- Add tasteful hover animations.
- Never invent project statistics, users, performance claims, or live URLs.
- Make all project content easy to edit.

## 7. Education

Create an elegant education section.

Institution: Kazakhstan-British Technical University (KBTU).

Field: Information Technology.

Location: Almaty, Kazakhstan.

Present this as a clean timeline or editorial layout.

Do not invent graduation dates, academic achievements, grades, or certificates.

## 8. Contact Section

Create a visually strong closing section.

Headline: "Have an interesting idea? Let's build it."

Include:
- Email contact link (use a clearly editable placeholder).
- GitHub.
- LinkedIn.
- A simple contact CTA.
- A minimal footer with copyright and navigation.

Do not publish a personal phone number, home address, student ID, or private documents.

## 9. Three-Language Internationalization

This is a mandatory academic requirement.

Implement a proper language-switching system for:

1. English (EN) — default.
2. Russian (RU).
3. Kazakh (KZ).

Requirements:
- Translate ALL website content, not just navigation.
- Translate headings, descriptions, buttons, project descriptions, skills labels, contact information labels and footer.
- Switching languages must update the interface immediately without reloading the page.
- Preserve the selected language while navigating between sections.
- Use a centralized translation dictionary.
- Keep the language selector visible and accessible.

Use natural, grammatically correct translations.

## 10. Animations and Interactions

Use Framer Motion or an appropriate lightweight animation solution.

Include:
- Smooth scrolling.
- Subtle section entrance animations.
- Elegant hover states.
- Animated navigation indicators.
- Subtle 3D movement in the hero.
- Smooth language transitions.
- Respect prefers-reduced-motion.

Animations should feel intentional and professional, not distracting.

Avoid excessive animation libraries and unnecessary performance overhead.

## 11. Responsive Design

The entire website must work perfectly on:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Requirements:
- No horizontal overflow.
- Proper typography scaling.
- Responsive project layouts.
- Touch-friendly controls.
- Mobile navigation.
- Optimized images and animations.
- Consistent spacing at all screen sizes.

## 12. Technical Implementation

Use:
- React.
- TypeScript.
- Tailwind CSS.
- shadcn/ui only where appropriate.
- Lucide icons where necessary.

Code quality:
- Reusable components.
- Clean folder structure.
- Semantic HTML.
- Accessible navigation.
- Descriptive component names.
- Centralized translations.
- Maintainable styling.
- No unnecessary dependencies.
- No fake functionality or broken links.

Make sure the project can be exported and maintained in GitHub and prepared for deployment to free external hosting.

## 13. Final Quality Requirements

Before considering the implementation complete:

- Check all navigation links.
- Check all three languages.
- Check mobile and desktop layouts.
- Check all buttons and interactions.
- Check for horizontal overflow.
- Check accessibility and contrast.
- Check for console errors.
- Ensure all content is truthful and editable.

## Final Design Instruction

Do not make this look like a template.

I want a portfolio that immediately communicates technical ability, design awareness, attention to detail, and personality.

Prioritize the hero section, typography, composition, project presentation, and responsive behavior.

Build the complete website, not just a hero mockup. Make deliberate design decisions rather than asking me to choose every detail.
```

### Response

```text
Lovable returned a generated React/TypeScript portfolio source tree rather than a prose answer. The
source repository recorded that first output at commit c13c676; I copied its 91 tracked files into
site/ without source edits and committed that snapshot as 249d91a. The full generated response is
therefore the source tree in that commit, not a summarized or recreated implementation.
```

### My evaluation

This is an AI-written evaluation draft for the author to verify. The first output includes the requested one-page sections and shared language dictionary, but its production build targets a Cloudflare worker rather than static InfinityFree hosting. The project list also includes a fictional JobMatch concept and a preview labelled “YOLOv8 · live”; these need truthful status labels before launch. The initial language key is `kz`, while the HTML language code should be `kk`.

---

## Exchange 2

*Review — read-only quality and security pass*

| | |
| --- | --- |
| Phase | review |
| Tool and model | Copilot SDK in VS Code; exact model not displayed |
| Date | 2026-12-11 |
| Context given | The TSIS #01 acceptance criteria, privacy constraints, changed portfolio source, local test/build output and dependency audit output. This was the assistant's review in this session, not a separate external service. |

### Prompt

```text
Review the changed TSIS #01 portfolio source against the supplied acceptance criteria and
privacy constraints. Inspect correctness/naming, security/privacy, maintainability, tests,
accessibility and failure handling. Return concrete findings with evidence and mark each
confirmed, plausible or unsupported. Do not edit files. Do not infer that hosting, translation
review, user testing or deployment has happened unless there is recorded evidence.
```

### Response

```text
**Confirmed findings**

1. The original Cloudflare Worker build target did not provide the static root `index.html`
   required by the chosen shared host. The Vite configuration and client entry now produce
   `dist/index.html`; the local production build passed. Public hosting is still unverified.
2. The former `kz` preference did not match Kazakh's required `kk` document language. The
   translation dictionary now uses `kk` and migrates a saved `kz` value. Tests and local browser
   checks observed the `kk` attribute and title.
3. The old preview said `YOLOv8 · live` without evidence and JobMatch was presented as built.
   The copy now marks all CSS mockups illustrative, JobMatch as not built, and its stack as
   planned. A component test verifies the misleading live label is absent.
4. The mobile navigation did not handle Escape or constrain keyboard focus. It now traps Tab
   within the modal, closes on Escape, and restores focus after the exit animation. Unit checks
   cover opening/closing; the local browser confirmed focus returns to the menu trigger.
5. The old contact area had no input validation. The new form validates name/email/message,
   encodes the mailto output, reports field errors accessibly and sends no data to a server.
   Boundary and component tests passed. Actual email-client delivery was not tested.
6. The first dependency audit found a high-severity `ws` and a low-severity `minimatch` advisory.
   `bun audit fix` updated transitive versions within declared ranges; the repeat audit checked
   546 packages and found no vulnerabilities.

**Plausible finding:** Kazakh and Russian wording may still need correction by a fluent human.
The author has not yet confirmed translation review, so no linguistic approval is claimed.

**Unsupported claim:** Cross-browser compatibility, real-device layout and deployed HTTPS
behavior cannot be concluded from a local VS Code Chromium run.

**Suggestion decisions:** The static build, language normalization, truthful preview labels and
validated contact form were accepted. Focus restoration was corrected to happen after the modal
exit animation and verified in a real browser. A server-backed contact endpoint was rejected:
it would add data collection outside this assignment's privacy/scope constraints. Keep the
mailto limitation explicit.
```

### My evaluation

This was a read-only review of the current CP4 working tree. Findings 1–6 were checked against
the recorded earlier source/build state, current diffs, local tests and audit output. The code
changes are in the working tree but have not yet been checkpoint-committed. The reviewer did not
verify the author's translations, classmate testing, screenshots or a public deployment.

## Exchange 3

*Planning — the path to a free static launch*

| | |
| --- | --- |
| Phase | planning |
| Tool and model | Copilot agent session in VS Code; exact model not displayed |
| Date | 2026-12-11 |
| Context given | The CP3 snapshot in `site/`, its TanStack Start/Cloudflare build config, the report's §2 backlog and acceptance criteria, the checker requirements, and the constraint that the author has no InfinityFree account. |

### Prompt

```text
Plan the remaining work so that this portfolio actually launches on free hosting before the
deadline. The generated build targets a Cloudflare Worker and does not emit a root index.html,
I have no InfinityFree account, the three languages must be switchable without a reload and the
report still needs deployed-site evidence. Give me an ordered plan with the risks of each step,
and tell me what would have to be thrown away if a step fails.
```

### Response

```text
The plan had five steps. First, replace the server build with a single static Vite entry
(`index.html` plus `src/main.tsx`) so any static host can serve it, accepting the loss of SSR and
keeping the loss reversible because the old config stays in Git history. Second, make the
language choice addressable: `?lang=kk|ru|en` read before first paint, stored in `localStorage`,
written back on every switch, with the old `kz` value migrated rather than deleted, so a shared
link opens in the right language. Third, keep the contact form client-only and `mailto:` based,
because a real endpoint would add data collection the assignment excludes. Fourth, deploy the
built `dist/` to Cloudflare Pages, which is free, HTTPS-only and needs no server code, and record
the change from InfinityFree as a declared deviation instead of pretending the original plan was
met. Fifth, capture evidence from the deployed URL, not from localhost, so §9 can be filled with
measurements rather than intentions. The riskiest step was the second, because three places wrote
language state independently; the plan therefore put the dictionary, `<html lang>`,
`document.title` and the query string behind one setter before any test was written. If Pages had
refused the static upload, the fallback was GitHub Pages with the same `dist/` tree.
```

### My evaluation

I accepted the plan because every step produced something checkable and the order avoided work
that a later step would invalidate. The decision I had to make myself was the hosting deviation:
the plan did not hide it, and the report now states it in §1 and §9.1. I did not accept the
implicit idea that "static" is a downgrade — the site never needed a server, and dropping the
worker removed a whole class of deployment failures.

---

## Exchange 4

*Testing — behaviour the first version only claimed*

| | |
| --- | --- |
| Phase | testing |
| Tool and model | Copilot agent session in VS Code; exact model not displayed |
| Date | 2026-12-11 |
| Context given | `site/src/components/portfolio/` (Nav, i18n, Contact, Projects), the Vitest/jsdom setup, and the acceptance criteria AC-01–AC-06 from the report. |

### Prompt

```text
Write behaviour tests, not snapshot tests, for the three things that broke during the port:
the language switch updating lang, title and storage (including a storage that throws), the
mobile menu closing on Escape and returning focus, and the contact form refusing an empty submit.
Add a regression test that the misleading "live" label is gone. Keep them in the existing Vitest
setup and tell me which acceptance criterion each one defends.
```

### Response

```text
The result was 13 component tests in `src/components/portfolio/portfolio-behavior.test.tsx`,
grouped by behaviour rather than by component. Navigation: the five section links are reachable by
accessible name. Language: switching to Russian rewrites the persistent metadata, the Kazakh button
uses the standard `kk` code, a stored `kz` preference is migrated, `?lang=ru` opens the page in
Russian, an unsupported `?lang=xx` is ignored, and choosing a language rewrites the address without
a reload. Storage: when reading `localStorage` throws, the page renders in English and reports the
failure; when saving throws, the newly selected language stays applied. Mobile menu: opening it
exposes a `dialog` named "Menu", Escape closes it, and choosing a section closes it too. Form: an
empty submit renders the translated field messages and does not report a submission. Projects: the
JobMatch illustration is checked for a label that does not claim a live product. Together with the
13 pure validation tests this is 26 tests in two files, green in about four seconds. Each test names the
acceptance criterion it defends in report §7.1, so a refactor that keeps the behaviour keeps the
tests green.
```

### My evaluation

I kept every assertion on something a user or a screen reader can observe — roles, accessible
names, `aria-invalid`, `<html lang>`, the address — and refused assertions on internal state,
which is why the language and menu tests did not need rewriting when the validation rules moved
out of `Contact.tsx`. The suite
has real gaps that I have written down instead of papering over: jsdom cannot measure layout, so
tap targets and overflow are proven by the browser audit against the deployed URL, not here, and
no test asserts that focus returns to the menu trigger after Escape — I verified that by hand and
listed it as a known limitation. The "does not claim a live product" check is a blunt string scan
that would also trip on a legitimate future use of the word; I accepted that trade because it is
cheap and the failure is loud rather than silent.

---

## Exchange 5

*Debugging — a mobile screenshot that lied*

| | |
| --- | --- |
| Phase | debugging |
| Tool and model | Copilot agent session in VS Code; exact model not displayed |
| Date | 2026-12-11 |
| Context given | The first captured evidence image, the capture command that produced it, the page at 390 px in a real device profile, and the deployed URL. |

### Prompt

```text
The mobile evidence screenshot shows the desktop layout with the sticky desktop header cropped at
390 pixels wide, but the same page in a phone-sized responsive preview looks correct. Either the
CSS is broken below 400 pixels or my capture is wrong. Explain which it is, prove it, and give me
a capture method whose output I can put in the report without lying about the viewport.
```

### Response

```text
The layout was not broken; the capture was. The screenshot had been taken by launching Edge
headless with a `--window-size=390,844` argument, and Chromium clamps the browser window to a
minimum width of roughly 500 px, so the page rendered at its desktop breakpoint and the image was
then simply cropped to 390 px. That also explains why the scripted measurement reported
`overflow=0` and `innerWidth=390`: the measurement was taken from a window whose layout viewport
never matched the crop. The proof is the header in the image — desktop navigation is visible where
a real 390 px device shows the hamburger button. The fix is to stop resizing a window and emulate a
device instead: a Playwright context with `viewport: {width: 390, height: 844}`,
`deviceScaleFactor: 3`, `isMobile: true`, `hasTouch: true` and an iPhone user agent, which sets the
layout viewport, the touch capability and the visual viewport correctly. Re-running the capture that
way produced `viewport=390x844 lang=en overflow=0` with the hamburger layout, and the screenshots in
`evidence/` were recaptured from the deployed URL afterwards.
```

### My evaluation

I had accepted the first image as evidence, which was the real mistake: a screenshot that does not
record its viewport is an assertion, not evidence. The explanation matched a symptom I could check
myself — a desktop header in a 390 px wide image — so I accepted the diagnosis and the emulation
fix, and I added a logged `viewport=` line to every capture so the claim can be audited later. I
rejected the alternative explanation, a CSS breakpoint bug, because the same build measured
`scrollWidth == innerWidth` at 320 px in the deployed audit, which cannot happen if the layout were
pushing the document wider than the screen. What I still cannot claim is a test on a real phone.

---

## Exchange 6

*Refactoring — the validation out of the component*

| | |
| --- | --- |
| Phase | refactoring |
| Tool and model | Copilot agent session in VS Code; exact model not displayed |
| Date | 2026-12-11 |
| Context given | `site/src/components/portfolio/Contact.tsx`, the translated error strings in the translation module, the existing jsdom component test, and AC-06 from the report. |

### Prompt

```text
Validation currently lives inside the Contact component behind useMemo and closures, so I can only
test it by rendering the whole form. Extract the rules into a pure module with no React import,
keep the translated messages injected from outside, and prove with boundary tests that the rules
are unchanged. Do not change what a visitor sees.
```

### Response

```text
The rules moved into `src/components/portfolio/contactValidation.ts`, a React-free module that
returns a map of error codes (`nameRequired`, `nameTooLong`, `emailInvalid`, `messageRequired`,
`messageTooLong`) instead of sentences, so the caller keeps ownership of translation and a new
message can never appear in only one language by accident. The rules themselves are unchanged:
name trimmed and required, rejected at 100 characters or more; email required to match a single
`local@domain.tld` shape and rejected above 254 characters; message trimmed, required and rejected
at 2,000 characters or more. A second export, `createMailtoHref(recipient, values)`, builds the
percent-encoded `mailto:` URL. `Contact.tsx` keeps only state, focus handling, code-to-message
mapping and rendering, and calls the module once per submit. Because the module is pure,
`contactValidation.test.ts` covers 13 cases without a DOM: a valid Unicode submission, empty and
whitespace-only fields, the 99/100 name boundary, malformed and over-long email addresses, the
1,999/2,000 message boundary, a check that submitted values are not mutated, and reserved
characters in the subject and body being encoded. The rendered form was re-checked afterwards with
the component test and with an empty submit against the deployed site, which still produce the same
translated messages and the same `aria-invalid` states, so visitor-facing behaviour did not change.
```

### My evaluation

This refactor paid for itself immediately: boundary cases that were previously reachable only by
typing into a rendered form became cheap to test, and the diff to `Contact.tsx` stayed small enough
to review line by line. I insisted on two constraints — no React import in the new module and no
hard-coded English inside it — because otherwise the extraction would have moved the coupling
rather than removed it. The trade-off I accepted is one extra function-call layer and a longer
argument list on submit, which I judged worth it for testability. The remaining gap is that a new
rule needs a new key in all three translations; the report lists that as a known limit rather than
hiding it.

