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
| Stack (HTML/CSS/JS, PHP, React..., and any CSS framework) | React, TypeScript, Tailwind CSS, TanStack Start/Router, Vite, Motion, Lucide React. |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | English, Russian and Kazakh. The source currently stores Kazakh as `kz` while setting `lang="kk"`; this needs standardizing and testing. |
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
| Prototype refinement | FR-03 to FR-08; NFR-01 to NFR-07 | must | 2 | Initial generation and a later responsive/contact refinement are visible in source history; quality work remains in progress. |
| Test, review and release | AC-01 to AC-06; NFR-01 to NFR-07 | should | 2 | Planned from the TSIS brief; launch cannot be marked done until the author publishes and checks the site. |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | `2f7b122` | None | Starter copied; baseline and requirements were formalized from the original pre-generation prompt. |
| CP2 Design | 2026-12-11 | `6173b21` | None | Added source diagrams and desktop/mobile wireframes based on the verified component layout and the author's original design prompt. |
| CP3 Prototype | 2026-12-11 | `249d91a` | None | Copied the 91 tracked files from the original first-output source commit unchanged into `site/`; later refinements will be separate commits. |
| CP4 Quality | pending | pending | pending | Pending translation, test, security and review evidence. |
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

The user-approved professional email is the contact method. It avoids publishing a phone number or
home address and requires no account or form backend. The address itself is intentionally public
and may receive spam; the author can replace it with a contact form or remove it later.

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
| Page or component structure | One TanStack route renders a React page composed of Nav, Hero, About, Skills, Projects, Education, Contact and Footer components. |
| Navigation | Same-page anchor links; the responsive menu uses the same section IDs. |
| Language switching | A React context supplies a centralized dictionary; selecting a language updates React state and the document `lang` without changing the route. |
| Storage | The selected language is stored in browser `localStorage` under `portfolio-lang`; there is no server-side database. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Keep a single scrolling page with anchor navigation. | Multiple routes for every section. | A single route matches the original one-page prompt and keeps the experience simple; long-page scrolling requires clear navigation and section headings. |
| 2 | Keep all translations in a typed shared dictionary. | Duplicate the page once per language. | Shared structure avoids content drift and updates immediately; the dictionary is larger and must be reviewed carefully for completeness. |
| 3 | Use an abstract code-cube animation and CSS project illustrations. | Use generic stock/AI photos or unverified project screenshots. | Avoids unlicensed or misleading imagery and respects reduced-motion preference; each illustration must be labelled as illustrative, not product evidence. |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| React, React DOM, Vite, TanStack Router/Start, Tailwind CSS | Application structure and styling | MIT (verified in installed package metadata). |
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
| Unused code | Initial output contains generated UI components; usage audit and removal are part of CP4. |
| Placeholder text | JobMatch AI is imaginary; the user approved including it only if labelled as a concept/not built. Its preview is generated artwork, not a real product screenshot. |
| Fabricated claims | The initial vision preview says `YOLOv8 · live`; this is not verified as a live system and will be corrected in CP4. |
| Exposed secrets | The starter checker W2 found no credentials, `.env`, nested Git folder or key-like value in the initial source snapshot. |
| Unnecessary packages | The original generated dependency set includes unused UI components/packages; the import/dependency audit and cleanup are pending. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
