# MoRmdn — Design System v4.0
Personal brand system for **Mohamed Ramadan**, Software Engineer — Mansoura, Egypt.
Codename: **Gulf dusk**.

> Source of truth for this repo's visual language. Implemented in
> `app/globals.css` (tokens and the animation layer), Tailwind utilities and the
> React components. The approved design is the claude.ai Design canvas
> "MoRmdn homepage, new direction", artboards `Midnight.dc.html` (desktop) and
> `Mobile-Midnight.dc.html` (phone).

> **v4.0 — Gulf dusk (December 2026).** Replaces Ledger/Obsidian. A deep indigo
> first screen with a tool in it (the brief), one saffron accent, quiet
> indigo-tinted paper below, each project in its own colour, and no section
> numbering. Readex Pro in both languages; JetBrains Mono for figures and labels.

---

## 0. Brand posture

| | |
|---|---|
| Feeling | Calm, exact, a little warm: a desk lamp at night, work about to ship. |
| Anti-pattern | Purple/blue gradient dev portfolio, glassmorphism cards, glows, emoji labels, generic template rhythm. |
| World | Evening in the Gulf: indigo grounds, saffron lamplight. The colour lives in the content (the scene, the project panels, the marketplace marks), not in the chrome. |
| Voice | First person, short sentences, numbers over adjectives. No exclamation marks, no trailing periods on headings and labels. |

---

## 1. Color

Light and dark follow the system setting by default (auto). The header toggle
cycles auto → light → dark, and a manual choice is kept. The token **names** are
roles shared by both themes: `ink-*` are the ground planes, `bone*` the
foreground ramp. Values live in `app/globals.css`: light in `@theme`, dark under
`:root[data-theme="dark"]` and `@media (prefers-color-scheme: dark)` for
visitors without JavaScript.

### 1.1 Values

| Token | Light | Dark (and `.band`) | Use |
|---|---|---|---|
| `ink-900` | `#F6F7FA` | `#0B0D17` | Page |
| `ink-800` | `#ECEEF4` | `#121526` | Alternate band |
| `ink-700` | `#FFFFFF` | `#161A2D` | Card, panel |
| `ink-600` | `#E3E6EE` | `#1B1F33` | Raised: selected chip, input, quiet button |
| `bone` | `#11162A` | `#EEF0F7` | Primary text |
| `bone-70` | ink at 0.78 | bone at 0.72 | Body text |
| `bone-62` | ink at 0.72 | bone at 0.64 | Secondary text |
| `bone-52` | ink at 0.62 | bone at 0.52 | **Contrast floor** (≥ 4.5:1 on every ground of its theme) |
| `bone-38 … 06` | — | — | Decoration only, never a word a reader needs |
| `line` / `line-strong` | ink at 0.10 / 0.22 | bone at 0.10 / 0.22 | Hairlines |
| `accent` | `#8F5600` | `#F5B13D` | The one accent (saffron) |
| `accent-bright` / `-dim` | `#7A4900` / `#663D00` | `#FFC25C` / `#D99A2B` | Hover / pressed |
| `on-accent` | `#FFFFFF` | `#2A1A00` | Text on an accent fill |
| `jade` | `#116A36` | `#4CC38A` | Status only: available, live |
| `device` | `#11162A` | `#262B45` | Phone frames |

On paper the accent darkens to a brown so it holds 4.5:1 as text (5.2:1 on the
alternate band); on indigo it is the bright saffron of the send button (9:1).

**Identity colours** are not accent. `--color-brand-*` mark a marketplace's own
logo and the review it quotes. `--color-project-*` (a plain `:root` block, see
§1.3) are each app's colour, taken from its store art, and only ever the ground
its artwork sits on in a featured panel or gallery tile. No text sits on them.

### 1.2 The band

`.band` applies the dark values in both themes. It marks the header, the hero,
Contact and the footer: the page opens and closes on indigo, with the paper
between. In the dark theme the band steps to `#0F1222` so it still reads apart.

### 1.3 Rules

- **One accent per viewport.** On the first screen it is the brief's send
  button. Elsewhere: Contact's WhatsApp cell, the focus ring, the open timeline
  bar, the client map's countries and lines, the selected chip's dot.
- The header's WhatsApp button is a raised quiet button, never accent, because
  it shares the first screen with the send button.
- The logo's saffron half is identity and exempt.
- Jade is status only and always paired with a word.
- No gradients between hues, no gradient text, no glows, no coloured shadows.
  The only gradients are the hero scene's fades into its own ground.
- Tailwind only emits theme variables a utility uses. A colour read through
  `var()` alone (the project colours) lives in a plain `:root` block.
- Text contrast: body ≥ 4.5:1, large display ≥ 3:1. Check both themes.

---

## 2. Typography

- **Text, both languages:** `Readex Pro`, variable `wght 160–700`, shipped as
  two unmodified Google Fonts subsets (Latin preloaded, Arabic on demand).
  Weights 400 and 500; 600 only where a label must hold its own.
- **Mono:** `JetBrains Mono` 400 / 500 for figures, dates, counts, section
  labels and meta. Always `tabular`.
- No width axis and no wide display voice any more.

> **Loading:** files are committed under `app/fonts/` (see `SOURCES.md`) and
> loaded with `next/font/local` in `components/DocumentShell.tsx`. No Google
> Fonts `<link>`, no `next/font/google`.

### 2.1 Scale

| Role | Size | Weight | Tracking | Notes |
|---|---|---|---|---|
| `.hero-headline` | 32 → 60 | 500 | −0.03em | Arabic 30 → 52, line height 1.3 |
| `display-xl` | 32 → 44 | 500 | −0.02em | Contact title |
| `display-l` | 28 → 32 | 500 | −0.01em | Section titles |
| `h1` | 30 → 44 | 500 | −0.02em | |
| `h2` | 24 → 30 | 500 | −0.01em | |
| `h3` | 19 → 21 | 500 | 0 | Offer, step and card titles |
| `body-l` | 17 → 18 | 400 | 0 | Intros |
| `body` | 16 | 400 | 0 | Default |
| eyebrow | 12 mono | 400 | 0 | Section label, `bone-52`, sentence case |

### 2.2 Rules

- Hierarchy is size and colour, not weight.
- No trailing period on headlines, labels or buttons.
- Numbers are mono and tabular, in one format across the page.
- Arabic: tracking 0, headings line height 1.4.

---

## 3. Spacing & layout

4px base. Steps: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128`.

- **Grid:** max content width **1240px**, page padding 32px desktop / 20px mobile.
- **Section rhythm:** 120px vertical padding desktop, 80px mobile, hairline
  between bands.
- **Breakpoints:** `sm 680 · md 900 · lg 1040 · xl 1240`.

### 3.1 Page order and grounds

Header (band) → Hero (band) → Services (`ink-900`) → Work (`ink-800`) → Reviews
(`ink-900`) → How it works (`ink-800`) → About, with the client map
(`ink-900`) → Experience (`ink-800`) → Questions (`ink-900`) → Contact (band) →
Footer (band). One source: `navSections` in `content/site.ts`.

### 3.2 The hero

One screen on the band, no scroll effect:

- Status line: jade dot, "Taking new projects", Mansoura's live time in mono.
- Headline, then intro (`introShort` below `sm`).
- **The brief**: a panel (`ink-700`, 20px radius) with "What do you need?"
  (four needs in a 2×2 grid), "Where should it run?" (three platforms, from
  `sm`), the first message as a chat bubble, the saffron **Send it on WhatsApp**,
  and "Done before": a project that did that kind of work (from `md`).
  Selected chips step to `ink-600` with a saffron dot.
- The numbers strip: four mono figures with captions on a hairline.
- Behind the text, from `md`: the night-desk scene, tinted saffron at author
  time, screen-blended, faded into the band on the text side and the foot.
  Mirrored in Arabic.
- On a 360x640 phone the send button is on the first screen in both languages.

---

## 4. Shape, border & elevation

| Token | Value |
|---|---|
| `--r-sm` | 6px (tags, inputs) |
| `--r-md` | 10px (buttons, small cards) |
| `--r-lg` | 16px (cards, panels) |
| `--r-xl` | 28px (hero panels, media) |
| `--r-pill` | 999px (status chips, nav) |

**Elevation is drawn with hairlines and surface steps.** A soft neutral
`--color-shadow` appears only on what floats: the map tooltip and the consent
notice. No coloured shadows, no glow, no grain.

---

## 5. Components

### Buttons
| Variant | Idle | Hover | Pressed |
|---|---|---|---|
| **Primary** | accent fill, `on-accent` label, `--r-md`, 500 | `accent-bright` | `accent-dim` |
| **Quiet** | `ink-600` fill, hairline, bone label (header WhatsApp) | `line-strong` border | — |
| **Ghost** | transparent, `line-strong` border, bone label | border `bone` | — |

Height 44px min (48 for the send button), 18px icons at stroke 1.5.

### Header
Sticky, 64px, on the band: logo (mark + `MoRmdn`), the sections flagged
`header` (Services, Work, Reviews, How it works, Questions), العربية, the theme
toggle and the quiet WhatsApp button. Its hairline appears once the page
scrolls. Below `lg` a menu button opens a sheet with every section and the
theme toggle; below `sm` the WhatsApp button steps aside. Sub-pages use the same
band (`SubpageHeader`) without section links.

### Services
A ruled list beside a sticky intro: per offer, title (linking to its service
page) with audience and body | includes (check icons) and "Seen in" (mono,
linked proof) | "Ask about this" and "Full service page". Ways to work follow.

### Work
Five featured panels, then "More projects" as a gallery of seven tiles (the
first spans two columns). A panel is an `ink-700` card split 5/7 with its art,
the art alternating sides: icon, meta, name, description, the outcome (or
AYCO's ledger), the case study link and store buttons (ghost, never accent).
A private panel steps back to `ink-900` with a dashed perimeter. A tile is
art over icon, name, meta and status. The art of both sits on the project's
own colour. "Project details" unfolds the story in place: under the panel, or
as a plane under the tile's row. Every panel is in the HTML; without
scripting they all stand open.

### Review card
Surface `ink-700`, `--r-lg`, 24px padding. Option C: the marketplace's mark at
the top as the source, and again large and faint (16%) in the corner, in the
marketplace's colour. Five CSS-shaped stars in `bone-70`. Translations are
labelled; originals are in a native disclosure. The block between
`review-cards:start/end` is exportable and uses tokens only.

### Review filter
Chips over the cards: All, then each marketplace with a brand dot, its mark
(name written out beside a glyph mark) and the count on this page. One data
attribute; CSS does the filtering.

### How it works
Four steps on one ruled row: "Step n" in mono, title, body, "You get" in mono
and the deliverable. Shared with the service pages.

### Questions
A sticky title beside native `<details>`, one per question, ruled, with a plus
that turns 45°. The first stands open. The same data feeds the FAQPage
structured data.

### Timeline (experience)
Unchanged in structure: one 2021 → now axis in mono, an expander per role, the
open row's bar in the accent, a jade Current chip.

### Client map
At the end of About ("where my clients are"). Land is `bone-10`, client
countries are the accent at 16–38% (log-scaled), Mansoura is the jade pin. Its
intro animation (pin drops, lines draw nearest first, countries fill) runs once
when it scrolls into view. Everything on it is also in the ranked list.

## 6. Motion & animation

- The hero headline moves 8px into place over 360ms at full opacity. Reduced
  motion starts with the headline in place.
- The mobile menu has a short, motion-safe entrance. Disclosure panels open
  immediately at their natural height.
- Interactive controls use brief colour, opacity, or border transitions. Map
  transitions communicate a change of filter or the country being inspected.
- **Hero entrance** (`.enter`): the status line and the numbers strip rise 8px
  at full opacity, 40ms apart. The headline, the intro and the brief only move
  (`.rise-lcp`), so the headline stays the LCP element and the send button is
  visible from the first frame. The hero has no scroll effect.
- The header's hairline fades in once the page scrolls; chips and list rows
  change colour in 180ms; the FAQ plus turns 45°.
- **Scroll reveal** (`[data-reveal]`): section headers, About blocks, timeline
  rows, the services list, review cards and the Contact columns
  fade up once on first view, 70ms apart within a group. Hairline grids reveal
  as a whole, never cell by cell, or the line colour shows through.
- **Timeline bars** (`.timeline-bar`) draw along the axis when their row
  appears.
- **Client map intro** (runs once when the map scrolls into view): the Mansoura
  pin drops in, lines draw outward nearest-first, each country fills and its
  dot pops as its line arrives. `--i` is the order from
  `scripts/generate-world-map.mjs`. The pin ring pulses slowly: the one loop.
- Every one of these uses `--ease-slow`, and reduced motion and print get the
  finished page. The
  standalone review export retains its own animated wall and reduced-motion mode.

## 7. Accessibility
- Hit targets ≥ 44×44.
- Pair status colour with a text label.
- Contrast: body ≥ 4.5:1, large display ≥ 3:1.

---

## Implementation status

Gulf dusk is built in both themes and both languages (December 2026).

---

## Change log

**v4.0 — December 2026: Gulf dusk.** Indigo and saffron replace Ledger and
Obsidian; Readex Pro replaces Archivo and IBM Plex Sans Arabic. The nav island,
progress ring, section rail and 01–07 numbering are gone for a sticky header.
The hero becomes a brief that writes the first WhatsApp message. Featured
panels and the gallery stay (a work explorer replaced them briefly), with each
project's art on its own colour; reviews gain marketplace
filters and the watermark card; How it works and Questions are sections of
their own; Skills folds into About, where the client map now sits.

**v3.0 — November 2026.** Ledger: light default with the Obsidian dark theme on
a toggle, ink band for Contact and the footer, wide Archivo display, nav island
and section rail, store-art hero figure and ledger strip, per-row experience
timeline, skills plates. The workbench photograph, film grain and career band
are gone.

**v2.1 — November 2026.** Workshop hero, single real app preview, warm ink
range, simplified typography and navigation, and motion focused on interaction.

**v2.0 — Sept 2026.** Tiered accent rule (§1.3) resolving the one-accent
contradiction · plane rhythm and held hero (§3.1) · film grain fully specced
(§4) · career band, Skills plate and private-project card (§5.1) · complete
per-section motion spec with reduced-motion fallbacks (§6.1) · cursor glow cut.
Palette, type scale, spacing base, shape tokens, elevation and motion tokens
unchanged.

**v1.0.** Initial system, implemented in Flutter.


### Portfolio enhancement — November 2026

- (Superseded: the technology strip and the marketplace summary under the hero were removed when the page was reordered for clients.) The first featured
  project leads with its artwork; three verbatim testimonials follow it as
  supporting evidence, before the remaining featured projects.
- (Superseded, late November 2026: the three-testimonial block was removed.
  A review about one project sits inside that project's details under
  "Client review"; the rest are in Reviews. A project card states each fact
  once: see AGENTS.md, "A project card says each fact once".)
- Featured projects show their outcome and availability on the face, followed by problem, responsibility, decisions and result inside the existing detail plane.
- Reviews use a static 1/2/3-column grid at phone/768px/1024px widths. Six appear initially; native disclosure contains the remaining server-rendered reviews. No loop or cloned review tracks remain on the site.
- Reviews show the document language first. Translations are labelled, with originals in an accessible native disclosure; no original is rewritten.
- Five rating stars share a portable CSS clip-path rather than repeating inline SVG paths; rating text and reduced-motion behavior remain unchanged.
- English remains at `/`; Arabic lives at `/ar/`. Arabic uses IBM Plex Sans Arabic, logical layout properties and RTL text. Logos, screenshots and geographic coordinates are not mirrored.
- Languages share project identifiers, assets, metrics and contact links. Availability labels describe supplied links rather than promising current store availability.
