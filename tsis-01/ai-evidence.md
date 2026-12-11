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

## Exchanges 2–6

Add real, unedited prompts, complete responses and the author's evaluations for planning, testing,
debugging, refactoring and review. Do not fill these sections with prompts or responses that were
not actually exchanged.
