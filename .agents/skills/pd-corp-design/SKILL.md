---
name: pd-corp-design
description: Corporate design guidelines for the freelance SAP developer & architect brand ("PD"). Use when designing, reviewing, or building any branded artifact — the website, documents, slide decks, PDFs, letters, diagrams, or new UI. Defines the brand's own choices (colors, typography, layout, imagery, tone) and the web implementation, on top of the minimalist-ui skill. Load when asked to "match the brand", "apply the corporate design", style a presentation/document, or keep visuals on-brand.
---

# PD Corporate Design

**Read `../minimalist-ui/SKILL.md` first.** It is the foundation: warm monochrome,
editorial typography, flat surfaces, no generic SaaS look. This skill adds what is
specific to the PD brand. **Where the two differ, this skill wins.**

Do not edit `minimalist-ui`: it is an unmodified third-party skill. Brand decisions go here.

Guiding feeling: **a well-set printed document — quiet, precise, generous whitespace.**

---

## PART 1 — Design language (any medium)

### 1.1 Color

| Role | Hex | Usage |
|------|-----|-------|
| Canvas | `#FBFBFA` | Default background |
| Surface | `#FFFFFF` | Cards, alternating sections |
| Bone | `#F7F6F3` | Quiet closing sections (contact, footer) |
| Ink | `#111111` | Headings, primary buttons, section rules |
| Ink Soft | `#2F3437` | Body text |
| Ink Muted | `#63615D` | Metadata, captions |
| Line | `#EAEAEA` | Borders, dividers |
| **Beige** | `#FBF3DB` (text `#855900`) | **Lead accent** |
| Pale Blue | `#E1F3FE` (text `#1B6090`) | Supporting: drawings, tags |
| Pale Green | `#EDF3EC` (text `#346538`) | Supporting: drawings, tags |
| Pale Red | `#FDEBEC` (text `#9F2F2D`) | Supporting: tags |

- **Beige is the signature, in small doses only:** offset behind the portrait, behind single words, a status badge, the email address. **Never as a full section or page background.**
- The other pastels distinguish categories (the three focus areas, blog topics). Do not use them as decoration.
- Blue and yellow text tones and the muted grey are darker than in `minimalist-ui` so small text meets WCAG AA. Keep them.

### 1.2 Typography

| Use | Typeface | Notes |
|-----|----------|-------|
| Headings, statements | **Newsreader** (display cut, 400) | tracking `-0.02em` to `-0.04em`, line-height 1.0–1.2 |
| Body, UI | **Geist** (400–600) | line-height 1.6, max. ~60 characters per line |
| Metadata, margin notes | **Geist Mono** (400) | small, normal case |

- All three are open source (OFL) and can be installed for Word, PowerPoint or Keynote. Fallbacks: Georgia, Arial, Menlo.
- Hierarchy comes from size and typeface, not from bold.
- **Never use Porsche Next** (licensed for Porsche projects only) or SAP "72".

### 1.3 Layout

- Content width max. 1200px on a 12-column grid, large vertical spacing.
- **Section head:** thin black rule, mono note in the left margin (3 columns), large serif heading to the right.
- Lists are ruled rows, not bullet points or check marks. Use cards only for drawings and links.
- Left-aligned throughout. No centered blocks.

### 1.4 Shapes

- Radius `12px` for cards and images, `6px` for buttons and controls, pill only for tags.
- 1px borders, no resting shadows. No visible gradients; one barely perceptible warm light spot is allowed.

### 1.5 Imagery & icons

- **Portrait:** natural color, gently muted with a warm tone (web: `grayscale(0.35) sepia(0.06) contrast(1.02)`). Skin must look alive, never grey, yellowish or orange; no near black-and-white. `12px` radius, beige panel offset to the bottom right. Not circular.
- **Drawings:** own black line drawings with one pastel shape. They must express the content (layers = architecture, wave turning into square signal = translation, braces = code).
- **Icons:** Phosphor Bold, used sparingly. Brand marks for LinkedIn and GitHub.
- No stock photos, placeholders, emojis, faux OS windows or decorative `<kbd>` elements.

### 1.6 Motion

- Gentle fade-in on scroll (12px, 600ms), hover changes at 0.2s. Content must be visible without motion.
- **One exception, the web intro** (`Intro.jsx`): invented front pages whirl in, then the PD sheet glides in calm and straight and becomes the homepage. The contrast is the point. About nine seconds, always skippable, never with reduced motion. Sheets may cast a shadow here, nowhere else. No further show effects.

### 1.7 Tone of voice

- **German:** professional, precise, self-assured, **not arrogant**. Partnerschaftlich, "auf Augenhöhe". The website addresses readers as "ihr/euch", legal pages as "Sie".
- Short, active sentences. Spell technical terms (ABAP, RAP, CAP, BTP, Fiori) correctly and consistently.
- **English:** idiomatic and equally concise, not word-for-word.
- No marketing fluff, no invented facts, figures or references. Only exception: the satire on the intro's front pages, obviously absurd and visibly labelled as made up.
- Bilingual by default (DE/EN), keep both in sync.

### 1.8 Quick recipe for a slide or document

1. Canvas or white background, wide margins, left-aligned.
2. Thin black rule, mono note on the left, large serif heading.
3. Body in Geist, lists as ruled rows.
4. One beige accent per page or slide, e.g. behind a key term.
5. Close on Bone (`#F7F6F3`) with a large serif line and the contact details.

---

## PART 2 — Web implementation

Project structure, content rules and workflow are in `AGENTS.md`. Everything about styling is here.

### 2.1 Tokens

`:root` in `src/styles/global.css` is the source of truth. No hex values in components. If a value in Part 1 differs from the code, the code wins; then update this file.

- **Type:** `--font-serif` (headings), `--font-sans` (text), `--font-mono` (metadata); sizes `--text-*`
- **Surfaces:** `--color-bg` (Canvas), `--color-surface`, `--color-bg-subtle` (Bone)
- **Text:** `--color-ink`, `--color-ink-soft`, `--color-ink-muted`
- **Accents:** `--color-beige` (lead accent), `--color-{red,blue,green,yellow}-{bg,ink}`
- **Shape:** `--radius-sm`, `--radius-md`, `--border`, `--shadow-hover`
- **Layout:** `--maxw`, `--gutter`, `--grid-gap`, `--space-section`

### 2.2 Reuse before writing new CSS

- **Utilities:** `.container`, `.section`, `.grid` (12 columns), `.section-head`, `.section-heading`, `.section-sub`, `.meta`, `.button--primary|quiet`, `.tag--red|blue|green|yellow`
- **Components:** `Icon.jsx` (icons), `Illustration.jsx` (drawings), `Reveal.jsx` (fade-in)

### 2.3 Responsive

- `clamp()` for fluid sizes. Main breakpoint `820px`, plus `640px` and `480px`.
- No horizontal scrolling down to 320px. Check with the longer German texts.

### 2.4 Motion & accessibility

- Fade in only via `<Reveal>`. Content must stay visible without `IntersectionObserver` and with `prefers-reduced-motion`.
- Contrast at least WCAG AA, visible keyboard focus.

### 2.5 Boundaries

- `minimalist-ui` mentions Tailwind: translate to plain CSS. No Tailwind, UI5 or other UI framework.
- No external requests on load. Fonts are self-hosted in `src/assets/fonts/` with their OFL texts; icons and images come from the build.
