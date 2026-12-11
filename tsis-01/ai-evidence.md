# TSIS #01 — AI Evidence

The original Lovable prompt below was supplied by Mahdi. The generated source is the response;
the first output is preserved unchanged in `site/` at commit `249d91a`. Later exchanges will be
added from real planning, implementation, testing, debugging, refactoring and review work. No
prompt or response will be reconstructed from memory.

## Exchange 1 — Implementation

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

Lovable returned a generated React/TypeScript portfolio source tree rather than a prose answer. The source repository recorded that first output at commit `c13c676`; I copied its 91 tracked files into `site/` without source edits and committed that snapshot as `249d91a`. The full generated response is therefore the source tree in that commit, not a summarized or recreated implementation.

### My evaluation

This is an AI-written evaluation draft for the author to verify. The first output includes the requested one-page sections and shared language dictionary, but its production build targets a Cloudflare worker rather than static InfinityFree hosting. The project list also includes a fictional JobMatch concept and a preview labelled “YOLOv8 · live”; these need truthful status labels before launch. The initial language key is `kz`, while the HTML language code should be `kk`.

---

## Exchange 2 — Read-only quality and security review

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

### My evaluation

This was a read-only review of the current CP4 working tree. Findings 1–6 were checked against
the recorded earlier source/build state, current diffs, local tests and audit output. The code
changes are in the working tree but have not yet been checkpoint-committed. The reviewer did not
verify the author's translations, classmate testing, screenshots or a public deployment.

## Exchanges 3–6

Still required: genuine planning, testing, debugging and refactoring exchanges. Do not fabricate
prompts, model names, responses or outcomes. The author must capture complete real exchanges
before claiming the six-exchange requirement is satisfied.
