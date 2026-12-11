# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Mahdi Jafari
**Group:** CSCI-2208
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Lovable free plan/free tokens only, confirmed by the author. |
| Assistant (tool) | Lovable for the first generated version; Copilot SDK in VS Code for this TSIS work. |
| Exact model (with its version, or `not displayed`) | not displayed by the available project history. |
| Stack (HTML/CSS/JS, PHP, React..., and any CSS framework) | React, TypeScript, Vite, Tailwind CSS, Motion and Lucide React. The final build path is a static client-rendered SPA; the original TanStack Start/Cloudflare build was removed because it did not emit an InfinityFree-ready `index.html`. |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | English (`en`), Russian (`ru`) and Kazakh (`kk`). Existing `portfolio-lang=kz` preferences are migrated to `kk`. |
| Hosting (InfinityFree, the subdomain) | Not set up yet. The author does not have an InfinityFree account or public URL. |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Visitors interested in Mahdi's education, skills and projects, including classmates, collaborators and potential internship contacts. |
| User goals | Understand who the author is, explore the portfolio sections in a chosen language, and reach the author through an approved contact link. |
| Scope | A single-page portfolio with an introduction, about section, grouped skills, selected projects, education, social/contact links, navigation and English/Russian/Kazakh translations. |
| Constraints | Truthful content only; no student ID, home address, phone, grades or documents; one-page React/TypeScript source; three languages; responsive desktop/mobile layout; free Lovable tokens and free InfinityFree hosting only; no credentials in Git. |
| Risks | The fictional JobMatch entry could be mistaken for a completed product; translations or technical claims may be inaccurate; public email can attract spam; third-party fonts require a network request; the current server build is not directly deployable to InfinityFree. |
| Exclusions | Authentication, a database, a server-backed contact form, paid services, fabricated project links or metrics, sensitive personal data and information about other people without permission. |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | Present the author's name, role, introduction and primary section links on the landing page. |
| FR-02 | Navigate to About, Skills, Projects, Education and Contact through in-page navigation. |
| FR-03 | Display the site in English, Russian or Kazakh, updating visible content without a page reload. |
| FR-04 | Remember the selected language across a reload using browser-local storage only. |
| FR-05 | Provide a responsive navigation menu and language controls on narrow screens. |
| FR-06 | Present grouped frontend, backend, database and tool skills without claiming expert-level proficiency. |
| FR-07 | Present TaskFlow and the computer-vision project as real work, and identify JobMatch AI as a concept that has not been built. |
| FR-08 | Show the author's education and approved email/social links; project links are active only when real URLs are supplied. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | At viewport widths from 320 px through 1920 px, essential content remains readable and the page has no horizontal overflow. |
| NFR-02 | Usability | All primary section links work, and each interactive control has a visible label or accessible name and a touch target of at least 40 px. |
| NFR-03 | Accessibility | Use semantic landmarks and headings, keyboard-operable controls, visible focus, meaningful image alternatives and a correct document language. |
| NFR-04 | Privacy | Do not publish student ID, address, phone, grades, documents or another person's data; do not persist visitor-entered information. |
| NFR-05 | Security | Commit no credentials or secrets; use no authentication or backend; avoid executable user-supplied content and misleading external links. |
| NFR-06 | Performance | Keep the production client bundle below 300 KB compressed and avoid unnecessary third-party requests beyond the chosen font service. |
| NFR-07 | Maintainability | Keep translated content in one typed dictionary, editable profile links/skills in a content module, and provide reproducible build/test commands. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a visitor, I want to understand Mahdi's background quickly so that I can decide whether to explore further. |
| US-02 | As a visitor, I want to jump to a portfolio section so that I can find relevant information without searching the page manually. |
| US-03 | As a Kazakh-, Russian- or English-speaking visitor, I want to switch language so that I can read the content comfortably. |
| US-04 | As a mobile visitor, I want usable navigation and content so that I can use the site on a phone. |
| US-05 | As a project reviewer, I want accurate project status and working links so that I can distinguish finished work from a concept. |
| US-06 | As a visitor, I want a safe contact method so that I can contact the author without needing an account or sharing unnecessary data. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | The landing page has loaded. | The visitor scans the hero. | The name, role, introduction and primary actions are present. |
| AC-02 | US-02 | The visitor is on the one-page site. | The visitor activates a section link. | The matching section becomes the URL fragment target and is brought into view. |
| AC-03 | US-03 | The page is open in any supported language. | The visitor selects another language. | All visible portfolio strings update, the document language is correct, and the page does not reload. |
| AC-04 | US-04 | The viewport is 320 px wide or greater. | The visitor uses the menu and scrolls the page. | Controls remain reachable, sections remain readable, and no horizontal overflow appears. |
| AC-05 | US-05 | Project entries are displayed. | The visitor reviews each project's status and links. | JobMatch is identified as a concept; no nonexistent demo/repository URL is presented as working. |
| AC-06 | US-06 | The Contact section is visible. | The visitor activates an approved contact link. | The link opens the intended email/social destination and the site does not store visitor data. |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Requirements and design | US-01 to US-06; FR-01 to FR-08 | must | 1 | Reconstructed from the exact pre-generation Lovable prompt; the report formalization is retrospective. |
| Prototype refinement | FR-03 to FR-08; NFR-01 to NFR-07 | must | 2 | Static-host build, language metadata, contact validation, mobile-menu accessibility and truthful project previews implemented locally; author's translation review remains. |
| Test, review and release | AC-01 to AC-06; NFR-01 to NFR-07 | should | 2 | Local tests and a local browser pass are recorded below; independent user testing, AI review evidence and deployment remain outstanding. |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | `2f7b122` | None | Starter copied; baseline and requirements were formalized from the original pre-generation prompt. |
| CP2 Design | 2026-12-11 | `6173b21` | None | Added source diagrams and desktop/mobile wireframes based on the verified component layout and the author's original design prompt. |
| CP3 Prototype | 2026-12-11 | `249d91a` | None | Copied the 91 tracked files from the original first-output source commit unchanged into `site/`; later refinements will be separate commits. |
| CP4 Quality | 2026-12-11 | pending | pending | Implemented a static Vite entry, accessible mobile-menu behavior, `kk` language metadata, translated client-side contact validation and truthful illustrative project labels; 22 unit/component tests pass so far. Review, author translation approval and final evidence are incomplete. |
| CP5 Launch | pending | pending | pending | Blocked on the author's InfinityFree account, public HTTPS URL and deployed checks. |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Main portfolio text and navigation | yes | yes | yes | Mahdi's original Lovable prompt and the project translation dictionary; owner: Mahdi | Original project content; translations must be personally reviewed by Mahdi. |
| Skills and education | yes | yes | yes | User-confirmed skills and KBTU/IT details in `src/content/`; owner: Mahdi | User-provided facts; no third-party content. |
| TaskFlow project entry | yes | yes | yes | User-confirmed team project and listed stack; owner: project team / Mahdi for his own description | No external screenshot or third-party names included. |
| JobMatch AI entry and preview | yes | yes | yes | User confirms this is imaginary; owner: Mahdi for the concept | Must be labelled concept/not built; preview is an illustration, not product evidence. |
| Computer-vision project entry | yes | yes | yes | User-confirmed project description; owner: Mahdi | No external image or third-party personal data in the preview. |
| Email, GitHub and LinkedIn links | n/a | n/a | n/a | User supplied/approved public email and approved social links; owner: Mahdi | Published by explicit user approval; no address, phone or account credentials. |
| Fonts and icon library | n/a | n/a | n/a | Google Fonts and Lucide React; maintainers of the respective projects | Licences and remote font request to be recorded in §4.5 and §7.5. |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Name and education | public | User confirmed name, KBTU and IT studies may appear. |
| City and skills | public | User confirmed city and skill list are suitable to publish. |
| Email and social links | public | User approved the professional email and LinkedIn; the profile links are included by request. |
| Student ID, address, phone, grades and personal documents | omitted | The assignment forbids publishing these details. |
| Other people's names, photos or private details | omitted | No other person is included unless permission is obtained. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Public email can attract spam; generated biographies could expose extra personal detail. | Use only the user-approved professional email and approved public facts; exclude sensitive identifiers and documents. |
| Copyright | Fonts, icons or project imagery could be copied without permission. | Identify third-party libraries/fonts and licences; use no unlicensed project screenshots or other people's photos. |
| False claims | A fictional project or overstated skill could be read as completed professional work. | Label JobMatch as a concept/not built, use user-confirmed project facts, and avoid invented metrics or expertise. |
| Bias in generated text | AI-generated biography or translations could misstate identity, ability or intent. | The author must review all three languages and correct inaccurate wording before marking translation review complete. |
| Account security | Lovable/GitHub/hosting credentials could be leaked from source or public history. | Never add credentials to the repository; the author creates the hosting account and uploads through its own control panel. |

### 3.4 Contact method

The user-approved professional email is public. A client-side form validates name, email and
message, then opens a prefilled `mailto:` URL; it does not send data to a server or persist the
visitor's message. The email may receive spam, and the form depends on a configured mail application.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
/
|-- #top Hero
|-- #about About
|-- #skills Skills
|-- #projects Projects (TaskFlow, JobMatch concept, computer vision)
|-- #education Education
|-- #contact Contact
`-- Footer
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | `design/wireframe-desktop.svg` |
| Mobile | `design/wireframe-mobile.svg` |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence | `design/language-switching-sequence.mmd`; original rendered diagram: `design/uml-language-sequence-original.svg` |
| Structure | component | `design/component-architecture.mmd`; original rendered diagram: `design/uml-architecture-original.svg` |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Vite serves `index.html`; `src/main.tsx` mounts `src/App.tsx`, which composes Nav, Hero, About, Skills, Projects, Education, Contact and Footer. The production output is static files in `dist/`. |
| Navigation | Same-page anchor links; the responsive menu uses the same section IDs. |
| Language switching | A React context supplies a centralized dictionary; selecting a language updates visible content, the HTML `lang`, page title and metadata without changing the route. |
| Storage | The selected language is stored in browser `localStorage` under `portfolio-lang`; old `kz` is migrated to `kk`. Storage failures are logged and do not prevent the page from rendering. There is no server-side database. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Keep a single scrolling page with anchor navigation. | Multiple routes for every section. | A single route matches the original one-page prompt and keeps the experience simple; long-page scrolling requires clear navigation and section headings. |
| 2 | Keep all translations in a typed shared dictionary. | Duplicate the page once per language. | Shared structure avoids content drift and updates immediately; the dictionary is larger and must be reviewed carefully for completeness. |
| 3 | Use an abstract code-cube animation and CSS project illustrations. | Use generic stock/AI photos or unverified project screenshots. | Avoids unlicensed or misleading imagery and respects reduced-motion preference; each illustration must be labelled as illustrative, not product evidence. |
| 4 | Build a static Vite SPA instead of the original Cloudflare Worker server target. | Keep the generated TanStack Start/Nitro server build. | The original build emitted Worker output without a static `index.html`; Vite now emits `dist/index.html` for the required static host. The site still needs a real InfinityFree deployment test. |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| React, React DOM, Vite, Tailwind CSS | Application structure and styling | MIT (verified in installed package metadata). |
| TypeScript | Source language and type checking | Apache-2.0 (verified in installed package metadata). |
| Motion | Page and component animation | MIT (verified in installed package metadata). |
| Lucide React | Interface icons | ISC (verified in installed package metadata). |
| Space Grotesk, Inter Tight, JetBrains Mono | Typography loaded from Google Fonts | Google Fonts service; each font's upstream licence applies. The remote font request is disclosed as a privacy/performance consideration. |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** `249d91a`

The full exact first prompt is in `ai-evidence.md`, Exchange 1. It begins with this exact excerpt:

```text
# Build a Premium Full-Stack Developer Portfolio — Mahdi Jafari

Create a complete, production-quality, responsive personal portfolio website for **Mahdi Jafari**, a full-stack web developer and IT student at KBTU (Kazakhstan-British Technical University), based in Almaty, Kazakhstan.

The website must feel like a professionally art-directed portfolio designed by an experienced product designer, not a generic AI-generated SaaS landing page.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | The active SPA entry imports only the portfolio sections; generated TanStack routes and UI component files remain in the copied source tree. They were not removed in this pass, so repository-level dead-code cleanup is incomplete. |
| Placeholder text | JobMatch AI is labelled “concept — not built”; its technologies are labelled as planned and its CSS artwork says “Illustrative preview.” |
| Fabricated claims | Replaced the unverified `YOLOv8 · live` label with “Illustrative preview”; no live system is claimed. |
| Exposed secrets | The starter checker W2 found no credentials, `.env`, nested Git folder or key-like value in the initial source snapshot. Final checker output is still pending. |
| Hosting incompatibility | Replaced the Cloudflare Worker build configuration with Vite's static build; a local build produced `dist/index.html` and assets. Public deployment has not been tested. |
| Unnecessary packages | Legacy generated dependencies remain in `package.json`; the active static bundle does not import the old server entry, but dependency pruning was not completed. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Projects navigation | navigation | Жобалар | Проекты | Projects |
| Mobile menu control | button | Мәзір | Меню | Menu |
| Contact form submit | button | Хатты дайындау | Подготовить письмо | Prepare email |
| Name required error | validation | Атыңызды енгізіңіз. | Введите имя. | Enter your name. |
| Invalid email error | validation | Дұрыс электрондық пошта мекенжайын енгізіңіз. | Введите корректный адрес электронной почты. | Enter a valid email address. |
| Page title | metadata | Махди Жафари — әзірлеуші портфолиосы | Махди Джафари — портфолио разработчика | Mahdi Jafari — Developer portfolio |
| JobMatch status | content | Тұжырымдама — жасалмаған | Концепция — не создано | Concept — not built |
| Footer navigation | navigation | Төменгі навигация | Навигация в подвале | Footer navigation |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Assistant-generated drafts are present. Mahdi's personal review is still required; no human translation review is claimed yet. |
| How the switch keeps the visitor on the same page | The React context updates component copy and metadata without a navigation or reload; Playwright in the local browser confirmed `ru` and `kk` output while the URL stayed on the same page. |
| `lang` attribute per language | `en` → `en`; `ru` → `ru`; `kk` → `kk`. The old saved value `kz` is normalized to `kk`. |
| UTF-8 and Kazakh letters checked on the deployed site | Source declares UTF-8 and local browser output rendered Kazakh text; no deployed site exists yet, so deployed encoding is NOT RUN. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01 | T-01 | PASS — local browser showed the hero name, role, introduction and actions. |
| AC-02 | FR-02 | T-02, T-05 | PASS — section anchor changed to `#projects`; local link check found no missing fragment targets. |
| AC-03 | FR-03, FR-04 | T-03, T-10 | PASS locally — RU/KK content and metadata updated without route change; language preference migration and storage failures are tested. |
| AC-04 | FR-05, NFR-01 | T-04 | PASS locally — tested 320/768/1440 px; document widths 305/753/1425 px did not exceed the viewports. No physical phone test yet. |
| AC-05 | FR-07, NFR-05 | T-11 | PASS locally — JobMatch is called a concept, planned technologies are identified, and preview labels are illustrative. |
| AC-06 | FR-08, NFR-04 | T-06, T-07 | PASS locally for validation and `mailto:` URL construction; actual mail-client handoff and classmate test remain unverified. |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Open local page and inspect named navigation and hero actions. | Main nav and primary links are labelled. | Main navigation, hero and links appeared in the local browser accessibility snapshot. | PASS | VS Code integrated browser, local Vite |
| T-02 | navigation | Activate “Explore My Work”. | URL targets `#projects`. | URL changed to `/#projects`. | PASS | VS Code integrated browser, local Vite |
| T-03 | language switching | Choose RU then KZ from the mobile menu. | Visible strings, `<html lang>` and page title update; route remains. | RU set `ru` and Russian title; KZ set `kk` and Kazakh title; same URL. | PASS | VS Code integrated browser, local Vite |
| T-04 | responsive layout | Set viewport widths 320, 768 and 1440 px; compare document/body width to viewport. | No horizontal overflow. | Widths were 305/753/1425 px for 320/768/1440 px viewports. | PASS | VS Code integrated browser, local Vite |
| T-05 | links | Check every `href="#..."` target and external-link relationship. | All fragments exist; approved external links use safe `rel`. | No missing fragment targets; four GitHub/LinkedIn links had `rel="noreferrer"`. | PASS | VS Code integrated browser, local Vite |
| T-06 | forms | Submit the contact form empty. | No handoff; name, email and message errors appear and inputs are invalid. | Three localized error alerts appeared; all corresponding inputs had `aria-invalid=true`. | PASS | VS Code integrated browser, local Vite |
| T-07 | forms | Run validation boundary and mailto-encoding tests. | Valid boundaries pass; invalid input is rejected; reserved characters are encoded. | 13 focused validation tests passed, including 99/100 name and 1,999/2,000 message boundaries. | PASS | Vitest, local |
| T-08 | accessibility | Inspect landmarks, navigation names, labelled fields and invalid-state attributes. | Semantic landmarks and controls expose names/states. | Local browser snapshot showed named nav/footer, labelled inputs, dialog and invalid form states. | PASS | VS Code integrated browser, local Vite |
| T-09 | browser compatibility | Load and exercise the page in the available browser. | Application renders and responds in that browser. | Loaded and interacted successfully in VS Code's Chromium 150. Cross-browser testing was not performed. | PASS (one browser only) | Windows, VS Code integrated browser |
| T-10 | error handling | Force localStorage read and write methods to throw in component tests. | Site stays usable, uses current/default language and logs the storage error. | Both error paths passed tests; failure did not prevent language state from updating. | PASS | Vitest/jsdom, local |
| T-11 | links | Inspect the JobMatch entry and all project preview labels. | No fabricated live claim or working URL; previews are marked illustrative. | JobMatch showed “Concept — not built”, planned stack, illustrative preview and no active demo/repository URL. | PASS | Vitest and local browser |
| T-12 | deployed-site checks | Open and test the public HTTPS URL after hosting. | URL, assets, translations and mobile layout work over HTTPS. | NOT RUN — no InfinityFree account, public URL or deployment evidence has been supplied. | NOT RUN | Not deployed |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| `bun run test` | Contact validation and portfolio navigation/language component tests. | 23 passed / 23 total across 2 files on 2026-12-11. |
| `bun run typecheck` | TypeScript project, including source and tests. | PASS; `tsc --noEmit` exited 0. |
| `bun run build` | Static production build. | PASS; Vite emitted `dist/index.html` and assets. Main JS gzip was 125.85 KB and CSS gzip 15.34 KB. |
| `bun run lint` | Full copied source tree. | FAIL: 5,303 Prettier errors and 7 Fast Refresh warnings across 80 files, largely inherited CRLF formatting. Targeted ESLint on changed files had no errors; one Fast Refresh warning remains in `i18n.tsx`. |
| Local browser checks | Language switching, links, layout and form feedback. | PASS for the observed checks above. This is not a public-site or cross-browser test. |
| `bun audit` | Dependency SCA across the lockfile. | First run found a high `ws` and low `minimatch` advisory; `bun audit fix` updated transitive versions within ranges. Re-run checked 546 packages and found no vulnerabilities. |
| DAST | Dynamic scan of the deployed app. | NOT RUN — no public deployment exists. Local browser interaction tests are not represented as a DAST scan. |

```text
Vitest: Test Files 2 passed (2); Tests 23 passed (23).
TypeScript: tsc --noEmit (exit code 0).
Vite: dist/index.html 1.30 kB; main JS 382.21 kB (125.85 kB gzip);
CSS 90.59 kB (15.34 kB gzip); build completed successfully.
bun audit: No vulnerabilities found (checked 546 packages).
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| Not run | The required classmate test has not happened yet. | No result is available. | Pending a real participant and author-recorded result; do not mark as passed. |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | NOT RUN | No public host or HTTPS URL yet. |
| Input validation | PASS locally | Client-side required, length and email checks; unit tests cover boundaries. Client checks are not a server security boundary. |
| Secret handling | PASS in baseline only | Initial checker W2 found no secret-like value. Re-run the supplied checker on the final tree before release. |
| SAST / SCA / DAST | PARTIAL | TypeScript, targeted ESLint and `bun audit` were run; two transitive audit findings were fixed. A deployed dynamic scan was not run because no public site exists. |
| Authentication (`none`, or the threat model) | none | Public static content only; no accounts or private data. |
| Graceful failure | PARTIAL | Storage failures are caught and logged; invalid form input is explained. `mailto:` depends on a visitor-configured email app and has no delivery confirmation. |
| Backup of source files | PASS | Source and earlier checkpoints are in Git history; final release commit/tag still needs to be created and pushed. |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | The complete TSIS #01 brief, required checkpoints, AC-01–AC-06 and evidence rules were supplied in the task context. |
| Repository map | The assistant inspected `tsis-01/site/`, its `src/components/portfolio/`, `src/content/`, `src/test/`, Vite config, package scripts, design sources and supplied Python checker. |
| Constraints | Preserve the first-output commit; use truthful author-approved content; no student ID, address, phone, grades, documents, credentials, paid services or fabricated test evidence; deploy only to the author's free HTTPS host. |
| Relevant files | `site/src/components/portfolio/`, `site/src/content/translations.ts`, `site/src/content/profile.ts`, `site/index.html`, `site/vite.config.ts`, `site/package.json`, `design/`, and `tests/`. |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
Read-only review request used by Copilot in this session:

Review the changed TSIS #01 portfolio source against the supplied acceptance criteria and
privacy constraints. Inspect correctness/naming, security/privacy, maintainability, tests,
accessibility and failure handling. Return concrete findings with evidence and mark each
confirmed, plausible or unsupported. Do not edit files. Do not infer that hosting, translation
review, user testing or deployment has happened unless there is recorded evidence.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Replace the Cloudflare Worker build target with static Vite output for InfinityFree. | accepted | The original build did not produce a root `index.html`; the current build does. | `site/vite.config.ts`; `bun run build` output. |
| 2 | Standardize Kazakh to `kk` and migrate old `kz` storage values. | accepted | The old key conflicted with the HTML language standard; current unit/browser checks cover `kk` and migration. | `site/src/content/translations.ts`, `site/src/components/portfolio/i18n.tsx`, tests. |
| 3 | Remove the unverified `YOLOv8 · live` label and mark project previews/JobMatch honestly. | accepted | The preview is CSS artwork and JobMatch is not built. | `site/src/components/portfolio/ProjectPreviews.tsx`, `Projects.tsx`, and `translations.ts`. |
| 4 | Restore mobile-menu focus only after the exit animation completes. | corrected | The first implementation restored focus during effect cleanup while the modal was exiting. Focus now returns through `AnimatePresence.onExitComplete`; verified in the local browser. | `site/src/components/portfolio/Nav.tsx`; local browser Escape check. |
| 5 | Add a server-backed contact endpoint to confirm message delivery. | rejected | The assignment and privacy scope do not allow a backend or storage; keep the validated `mailto:` handoff and disclose its delivery limitation. | `contactValidation.ts`, `Contact.tsx`, and §7.5. |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | NOT SET UP — no public URL supplied. |
| Final commit | Pending final checkpoint commit. |
| Release tag | Not created. |
| Launch date | Not launched. |
| Hosting limitations | The author must create the free InfinityFree account/subdomain, enable HTTPS and upload `site/dist/`; credentials must not be shared. |
| Known limitations | Not publicly deployed; translations still need the author's review; classmate test and final launch screenshots are missing; full-tree lint is failing as recorded in §7.3. |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | NOT RUN | No public URL. |
| Every navigation path | NOT RUN | No public URL. Local fragment checks passed. |
| Every asset (images, fonts, styles) | NOT RUN | No public URL. Local Vite build emitted required files. |
| Every form | NOT RUN | No public URL. Local validation passed; mail-client handoff not tested. |
| Mobile layout | NOT RUN | No public URL. Local viewport measurements are in §7.2. |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| Deployment and HTTPS checks | Not possible until the author publishes the static build to their own free host; don't convert this blocker into a pass. |
| Full-tree lint | The copied generated tree has 5,303 formatting errors and 7 warnings; resolving all unrelated files is outside this focused CP4 change. |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
