# Spacing, typography and white space guide (the UX of the anatomy)

Read this file when designing a layout, a wireframe with measurements, or when writing HTML/CSS for a landing page. The numbers below are **starting defaults**. The chosen font and brand may call for adjustments, but keep the proportions and the rules.

## Contents
1. Principles (why space converts)
2. Spacing system (8 pt grid and tokens)
3. Typography (scale, sizes, line height, line length)
4. Anatomy with measurements, section by section
5. Forms and buttons (measurements)
6. Layout, containers and breakpoints
7. Color and contrast
8. Ready-made CSS tokens
9. Visual QA checklist

---

## 1. Principles

- **White space is an active element.** It groups, separates, ranks and draws attention. An often-cited study (Lin, 2004): space between paragraphs and in the margins raised comprehension by almost 20%. Other studies show a larger effect on satisfaction than on reading speed. Space also conveys quality and trust.
- **Micro vs. macro.** Micro = line height, space between label and field, between icon and text. Macro = between sections, side margins, around the hero and the CTA. Micro errors hurt reading; macro errors hurt the understanding of the structure.
- **Law of proximity (Gestalt): internal space is always smaller than external.** Related elements sit closer to each other than to any other group. Example: a section title is closer to its paragraph (16–24 px) than to the previous section (64–120 px). A label is closer to its field (6–8 px) than to the previous field (20–24 px). If this rule breaks, the visitor groups things wrongly.
- **Space is also hierarchy.** The element with the most space around it looks the most important (isolation effect). That is why the CTA and headline get the most room in the hero.
- **Intentional density.** Compact (4–12 px) inside small components; comfortable (16–24 px) inside cards, buttons and forms; spacious (32 px+) between blocks and sections.

## 2. Spacing system

Use an **8 px base** (with 4 px for fine adjustments). Every spacing is a value from this scale, never random values such as 13 px or 37 px.

| Token | px | Typical use |
|---|---|---|
| `--space-1` | 4 | icon ↔ text, label ↔ helper/error |
| `--space-2` | 8 | label ↔ field, compact list items |
| `--space-3` | 12 | small button vertical padding, chip gap |
| `--space-4` | 16 | gap between fields (min.), title ↔ small paragraph, mobile card padding |
| `--space-5` | 24 | gap between fields (comfortable), desktop card padding, mobile gutter |
| `--space-6` | 32 | headline ↔ subheadline ↔ CTA in the hero, between groups inside a section |
| `--space-7` | 48 | section title ↔ content, mobile section padding |
| `--space-8` | 64 | desktop section padding (default) |
| `--space-9` | 96 | desktop section padding (spacious), hero |
| `--space-10` | 128 | spacious desktop hero, separation of main blocks |

### Recommended vertical rhythm

| Relationship | Mobile | Desktop |
|---|---|---|
| Section vertical padding (top and bottom) | 48–64 px | 80–120 px |
| Hero padding | 32–48 px top / 48 px bottom | 64–96 px top / 96–128 px bottom |
| Section title → first content | 24–32 px | 32–48 px |
| Between groups inside a section | 32 px | 48 px |
| Between paragraphs | ≈ 1 line (16–24 px) | 20–24 px |
| Between cards in a grid (gap) | 16 px | 24–32 px |
| Side margin (page gutter) | 16–24 px | 32–80 px (or a centered container) |

Rule of thumb: the space between sections must be **visibly larger** than any space inside a section (at least 2×). Alternating backgrounds between sections reduces the need for extra space.

## 3. Typography

### Sizes and scale

Use a modular scale: ratio **~1.2 on mobile** (less contrast, small screen) and **~1.25–1.333 on desktop**. Use `clamp()` for a fluid transition.

| Role | Mobile | Desktop | Weight | Line height |
|---|---|---|---|---|
| H1 (hero headline) | 32–40 px | 48–64 px | 700–800 | 1.1–1.2 |
| H2 (section title) | 26–30 px | 36–44 px | 700 | 1.15–1.25 |
| H3 (card/benefit title) | 20–22 px | 22–26 px | 600–700 | 1.25–1.3 |
| Subheadline / lead | 18–20 px | 20–24 px | 400 | 1.4–1.5 |
| Body | 16–18 px | 17–20 px | 400 | 1.5–1.7 |
| Button | 16–18 px | 17–18 px | 600–700 | 1 (height comes from padding) |
| Form label | 15–16 px | 15–16 px | 500–600 | 1.3 |
| Field text (input) | **16 px minimum** | 16 px | 400 | — |
| Microcopy / legal / helper | 13–14 px | 13–14 px | 400 | 1.4 |

Rules:
- **Body never below 16 px.** For comfortable landing page reading, 17–18 px on desktop is great.
- **Inputs at 16 px or more on mobile:** iOS Safari auto-zooms fields with a smaller font, which breaks the form layout.
- **Headline: tight line height (1.1–1.2). Body: loose line height (1.5–1.7).** Large titles at 1.5 look loose; body at 1.2 is tiring.
- Tracking (letter-spacing): slightly negative on large titles (−0.01 to −0.02 em); 0 on body; positive (+0.04 to +0.08 em) only on short uppercase text (eyebrows/labels).
- 2 font families at most (e.g. one for titles, one for body) and 3–4 weights in total.
- Align left. Avoid justified text (it creates "rivers" of space) and centered blocks of more than 2–3 lines.
- Hero headline of ~2–3 lines at most on mobile. If it goes over, shorten the copy before reducing the font.

### Line length (measure)

- **Body: 50–75 characters per line (target ~66)** — Baymard's recommendation, based on classic typography (Ruder, Bringhurst). WCAG 1.4.8 (AAA) suggests 80 at most.
- Mobile naturally lands at 30–50 characters, which is fine.
- In CSS: `max-width: 65ch` on text blocks. Never let text stretch to the full container width on large screens.
- Centered subheadline: `max-width: 40–48ch`. Headline: `max-width: 16–22ch` usually gives good breaks.

### Paragraph spacing and accessibility (WCAG 1.4.12, level AA)

The page can't lose content when the user increases line height to 1.5× the font size, space after paragraphs to 2×, letter-spacing to 0.12× and word-spacing to 0.16×. In practice: don't use fixed heights on text containers, `overflow: hidden` on text or `!important` on text-spacing properties. Use relative units (rem/em).

## 4. Anatomy with measurements, section by section

### Hero (the block with the most room on the page)

```
[padding-top: 32–48 mobile / 64–96 desktop]
Eyebrow (optional, 13–14 px uppercase)          ↓ 12–16 px
H1 headline (32–40 / 48–64 px, lh 1.1)          ↓ 16–24 px
Subheadline (18–20 / 20–24 px, max 45ch)        ↓ 24–32 px
[CTA button 48–56 px high]                      ↓ 12 px
Risk microcopy (13–14 px)                       ↓ 24–32 px
Short proof (stars/avatars/logos)
[padding-bottom: 48 mobile / 96–128 desktop]
```
- 2-column desktop: copy 50–55% / visual or form 45–50%, gap 48–80 px. Align the top of the headline with the top of the visual/form.
- Mobile: headline + subheadline + CTA must fit on the first screen (~650 px of usable height). The visual goes below the CTA.
- Logo bar right after the hero: 32–48 px padding, logos 24–32 px high, gap 32–48 px, in gray.

### Standard section (benefits, how it works, proof)

```
[section padding: 48–64 mobile / 80–120 desktop]
Eyebrow (optional)                       ↓ 8–12 px
H2 (26–30 / 36–44 px, max ~20ch)         ↓ 16 px
Section intro (max 60ch)                 ↓ 32–48 px
Card grid (gap 16 / 24–32 px)
   Card: padding 20–24 / 24–32 px; icon ↓ 16; H3 ↓ 8; text
[Repeated CTA, if any: ↑ 48 px above]
```

### Testimonials

- Cards with 24–32 px padding, round 40–56 px photo, name at 15–16 px 600, role/company at 14 px in gray.
- Testimonial highlight at 18–20 px; body 16 px.
- 24 px gap between cards; masonry/grid, not a carousel.

### FAQ

- Accordion item with a clickable area ≥ 48 px high, 16–20 px vertical padding, 1 px dividers.
- Question 17–18 px 600; answer 16 px, max 65ch, 8–12 px below the question.

### Final CTA

- Full-width strip, 64–96 px padding (desktop) / 48–64 px (mobile).
- Headline 28–40 px; same button as the hero; risk reducer 12 px below.

### Minimal footer

- 24–32 px padding, 13–14 px text, sufficient contrast (don't use an overly light gray).

## 5. Forms and buttons (measurements)

| Element | Measurement |
|---|---|
| Input height | 48–56 px (min. 44) |
| Input inner padding | 12–16 px vertical, 16 px horizontal |
| Input font | ≥ 16 px |
| Label ↔ field | 6–8 px |
| Field ↔ helper/error | 4–6 px |
| Field ↔ next label | 20–24 px (well-separated groups) |
| Field groups (form sections) | 32 px |
| Last field ↔ button | 24–32 px |
| Primary button | 48–56 px high; 24–32 px horizontal padding; full width on mobile |
| Choice buttons (multi-step) | ≥ 56 px high, 12 px gap, entire area clickable |
| Form card | 24 (mobile) / 32–40 px (desktop) padding, 12–16 px radius |
| Input border | 1–2 px, contrast ≥ 3:1 with the background |
| Focus | visible 2–3 px outline with a 2 px offset |

Tap targets (3 different references, not interchangeable): WCAG 2.2 AA requires at least **24×24 px**; Apple HIG and WCAG AAA use **44×44**; Material Design recommends **48×48 dp**. For landing pages, use **48 px** as the default on main elements, because it satisfies all three. Keep ≥ 8 px between neighboring targets.

## 6. Layout, containers and breakpoints

| Item | Value |
|---|---|
| Main container | max-width 1120–1200 px, centered |
| Text container (reading sections) | max-width 680–720 px (~65ch) |
| Desktop grid | 12 columns, 24–32 px gutter |
| Tablet grid | 8 columns, 24 px gutter |
| Mobile grid | 4 columns, 16 px gutter, 16–24 px side margin |
| Breakpoints | ~640 (large mobile), ~768 (tablet), ~1024 (desktop), ~1280 (wide) |

- Design first at 375–390 px wide.
- Benefit cards: 1 column (mobile) → 2 (tablet) → 3 (desktop). More than 4 per row makes reading hard.
- Images never stuck to the edge of the text: minimum gap of 24 px (mobile) / 48 px (desktop).

## 7. Color and contrast

- Normal text: contrast ≥ **4.5:1** (WCAG AA). Large text (≥ 24 px, or ≥ 18.66 px bold): ≥ **3:1**.
- Field borders and essential icons: ≥ 3:1.
- Body in dark gray (#1a1a1a to #333) on a light background; avoid light gray "to look elegant".
- Accent color reserved for the primary CTA (that is what creates the isolation).
- Alternating section backgrounds with a subtle difference (e.g. white / #F7F8FA) help mark the page's "layers".

## 8. Ready-made CSS tokens

```css
:root {
  /* spacing — base 8 */
  --space-1: .25rem; --space-2: .5rem; --space-3: .75rem; --space-4: 1rem;
  --space-5: 1.5rem; --space-6: 2rem; --space-7: 3rem; --space-8: 4rem;
  --space-9: 6rem;  --space-10: 8rem;

  /* fluid typography (mobile → desktop) */
  --fs-h1:   clamp(2rem, 1.4rem + 3vw, 3.75rem);     /* 32 → 60 */
  --fs-h2:   clamp(1.625rem, 1.3rem + 1.6vw, 2.5rem); /* 26 → 40 */
  --fs-h3:   clamp(1.25rem, 1.15rem + .5vw, 1.5rem);  /* 20 → 24 */
  --fs-lead: clamp(1.125rem, 1.05rem + .4vw, 1.375rem);/* 18 → 22 */
  --fs-body: clamp(1rem, .96rem + .2vw, 1.125rem);    /* 16 → 18 */
  --fs-small: .875rem;                                 /* 14 */

  --lh-tight: 1.15; --lh-snug: 1.3; --lh-body: 1.6;

  --measure: 65ch;
  --container: 72rem;          /* ~1152px */
  --gutter: clamp(1rem, .5rem + 2.5vw, 2.5rem);
  --section-y: clamp(3rem, 2rem + 5vw, 7rem);   /* 48 → 112 */
  --tap: 3rem;                 /* 48px */
  --radius: .75rem;
}

body { font-size: var(--fs-body); line-height: var(--lh-body); }
h1 { font-size: var(--fs-h1); line-height: var(--lh-tight); letter-spacing: -.02em; max-width: 20ch; }
h2 { font-size: var(--fs-h2); line-height: 1.2; letter-spacing: -.01em; max-width: 24ch; }
h3 { font-size: var(--fs-h3); line-height: var(--lh-snug); }
p, li { max-width: var(--measure); }
p + p { margin-top: 1em; }
.section { padding-block: var(--section-y); }
.container { max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); }
.stack > * + * { margin-top: var(--space-4); }       /* internal rhythm */
.section-title + * { margin-top: var(--space-6); }   /* title → content */
.btn { min-height: var(--tap); padding: .875rem 1.75rem; font-size: 1.0625rem; font-weight: 700; }
input, select, textarea { font-size: 1rem; min-height: var(--tap); padding: .75rem 1rem; }
label { display: block; margin-bottom: var(--space-2); font-weight: 600; }
.field + .field { margin-top: var(--space-5); }
@media (max-width: 640px) { .btn { width: 100%; } }
```

## 9. Visual QA checklist

- [ ] Every spacing is a multiple of 4/8 (no random values)
- [ ] Internal space < external space in every group (title↔text < section↔section; label↔field < field↔field)
- [ ] Space between sections ≥ 2× the largest space inside a section
- [ ] Body ≥ 16 px, line height 1.5–1.7; titles at 1.1–1.25
- [ ] Text lines ≤ 75 characters on desktop
- [ ] Inputs with font ≥ 16 px; height ≥ 48 px
- [ ] CTA ≥ 48 px high, full width on mobile, with the most room around it in the hero
- [ ] Headline + CTA visible on the first mobile screen (375×667)
- [ ] Text contrast ≥ 4.5:1; field borders ≥ 3:1
- [ ] 200% zoom and WCAG 1.4.12 spacing tests with no cut-off text
- [ ] Squint test: headline → CTA → visual, in that order
