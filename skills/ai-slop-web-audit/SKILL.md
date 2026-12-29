---
name: ai-slop-web-audit
description: "Audits landing pages and web pages for AI-slop design signals through a conversion lens: 0-100 score, evidence, top 10 fixes, redesign plan and style rules."
---

# AI Slop Web Audit

A rigorous audit of landing pages and web pages that finds everything that makes them look AI-generated or assembled from a template, and what that costs in credibility and conversion.

This skill **audits**. It doesn't generate. It diagnoses, proves with evidence and prescribes. To build the page afterwards, use an available frontend or design skill with the style rules this audit delivers.

Core principle: **one isolated signal is not slop. Slop is a pile-up of defaults without intention.** Inter is not a problem for a brand that chose Inter for a documented reason. Inter + purple gradient + "✨ New" badge + 3 identical cards + "Elevate your business" is.

---

## Step 0 — Collect the page (before any opinion)

Never audit from memory or from a description alone. Get the real page:

| Input | How to collect |
|---|---|
| URL | Open it in a browser. Take desktop (~1440px) and mobile (~390px) screenshots of the first screen and the full page. With no browser, fetch the text and warn that the visual analysis is limited. |
| Screenshot | Read the image. Ask for the mobile version if only desktop was sent. |
| Code (HTML/JSX/CSS) | Read the files. Look for fonts, color tokens, radii, shadows, animation classes and heading hierarchy. |

With browser access, run this token extractor in the page console for objective evidence (font, palette, radii, shadows, gradients, headings, overflow):

```js
(() => {
  const els = [...document.querySelectorAll('body *')].filter(e => e.offsetParent !== null);
  const tally = f => { const m = {}; els.forEach(e => { const v = f(getComputedStyle(e)); if (v) m[v] = (m[v] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 12); };
  return JSON.stringify({
    fonts: tally(s => s.fontFamily.split(',')[0]),
    sizes: tally(s => s.fontSize),
    weights: tally(s => s.fontWeight),
    textColors: tally(s => s.color),
    bgColors: tally(s => s.backgroundColor !== 'rgba(0, 0, 0, 0)' ? s.backgroundColor : null),
    gradients: tally(s => s.backgroundImage.includes('gradient') ? s.backgroundImage.slice(0, 90) : null),
    radius: tally(s => s.borderRadius !== '0px' ? s.borderRadius : null),
    shadows: tally(s => s.boxShadow !== 'none' ? s.boxShadow.slice(0, 70) : null),
    blur: tally(s => s.backdropFilter && s.backdropFilter !== 'none' ? s.backdropFilter : null),
    headings: [...document.querySelectorAll('h1,h2,h3,h4')].map(h => h.tagName + ': ' + h.textContent.trim().slice(0, 70)),
    ctas: [...document.querySelectorAll('a,button')].map(b => b.textContent.trim()).filter(t => t && t.length < 40).slice(0, 25),
    horizontalOverflow: document.documentElement.scrollWidth > innerWidth
  }, null, 1);
})()
```

Quick reading: one font family with only 400/600/700 weights = default typography. A dominant radius ≥16px on almost everything = "everything rounded". More than one decorative gradient = a color signal. `horizontalOverflow: true` = critical bug.

## Step 1 — Context (infer first, ask later)

Context needed: product or service, audience, page goal, primary action, traffic source (Meta or Google ad, organic, outbound), existing visual identity, competitors.

1. **Infer from the page itself** whatever you can (what it sells, to whom, main CTA).
2. Ask **5 objective questions at most**, only about what can't be inferred and changes the diagnosis. The most valuable one is usually: "where does the traffic come from, and which ad or promise leads to this page?".
3. If the person isn't available to answer, proceed with the most reasonable assumptions and list them at the top of the report.

## Step 2 — Objective inventory by section

Before judging, describe each section as it is: nav, hero/first screen, each body section in order, social proof, price/offer, FAQ, final CTA, footer. One factual line per section (layout, elements, main copy). This prevents judging what doesn't exist.

## Step 3 — Scan against the signal catalog

Compare each section with the `Signal catalog` below. For each signal found, record **exact evidence**: the literal text, hex/rgb, px value, CSS class, animation name, file and line. "Uses generic colors" is not evidence. "`#7C3AED` → `#3B82F6` gradient on the h1 and both buttons" is.

## Step 4 — Intent filter (avoids false positives)

For each signal, ask: **is there a reason tied to the brand, the audience or conversion?**

- Yes, and it is visible or documented → lower the severity or drop it. Record it as an "intentional default".
- No apparent reason → keep it.
- Also apply two global tests:
  - **Logo swap test:** without the logo, could this page belong to a competitor? If so, the final score is at least 51.
  - **"Who made this?" test:** if someone said "an AI made this", would you believe it right away? If so, the slop is structural, not just cosmetic.

## Step 5 — Reproducible scoring

The "looks AI-made" score (0-100) is the sum of 8 categories. In each one, assign 0%, 25%, 50%, 75% or 100% of the weight:

| Category | Weight | 0% | 50% | 100% |
|---|---|---|---|---|
| Hero and first screen | 15 | Clear direction, specific promise, visual proof | Some defaults, decent promise | Badge + gradient word + empty subtitle + vague CTA |
| Layout and composition | 15 | Real hierarchy, varied rhythm | Some sections repeat the pattern | Every section = title + paragraph + identical cards |
| Typography | 10 | Clear scale, purposeful font pairing | Default font, decent scale | One default sans, little size/weight variation |
| Color and surfaces | 10 | Dominant color with a function, accents with a role | SaaS palette but consistent | Blue-purple, gradients, glass, shadows and radii everywhere |
| Icons, images and proof | 20 | Real product/service, verifiable proof | Partial or weak proof | Decorative icons, stock/AI images, unsourced numbers, anonymous testimonials |
| Copywriting | 15 | Specific: what, for whom, how, how much | Mix of specifics and cliché | Empty phrases, superlatives, automatic rule of three |
| Motion and interaction | 5 | Animation only where it helps | Some decorative animation | Fade-up everywhere, counters, glow, hover on non-clickable items |
| Technical execution | 10 | Solid mobile, a11y and links | Minor flaws | Breaks on mobile, overflow, poor contrast, broken links |

Bands: 0-25 designer with a clear direction · 26-50 generic with some identity · 51-75 clearly AI/template · 76-100 severe pile-up. Show the score per category so it can be audited.

## Step 6 — Severity and impact

Each finding gets:

- **Severity:** Critical (remove now; breaks trust or makes the page obviously generic) · High (greatly weakens identity or conversion) · Medium (adds to the generic look) · Low (refinement).
- **Main impact:** credibility, differentiation, clarity or conversion. Say which and why, in one sentence.

Rule: anything that breaks trust (fake or unverifiable proof, a client logo with no case, a mobile bug, a broken CTA) is **Critical** by default, even if it looks "small".

---

## Signal catalog

➕ marks signals that go beyond the base checklist.

### 1. Hero and first screen
- Fully centered hero with a decorative badge/pill above the title.
- "✨ New", "Powered by AI", "Revolutionary" badge or equivalent.
- Title with one isolated word in purple, orange, italic, gradient or an accent color.
- Blue-purple gradient, glow, blur, blob or gradient text.
- Subtitle that names no product, audience, benefit or differentiator.
- Two CTAs with the same visual weight, or a vague CTA ("Learn more", "Get started", "Discover").
- ➕ "Hero metric template": a giant glowing number ("10x", "+300%") with no source or context.
- ➕ Generic dashboard/phone mockup floating in perspective instead of a real product screen.
- ➕ Message mismatch with the ad or traffic source (the promise that earned the click isn't on the first screen).

### 2. Layout and composition
- Three or four perfectly identical cards.
- Generic bento grid with no real hierarchy between blocks.
- Every section with the same rhythm: title, paragraph, cards.
- Overly uniform spacing, radii, shadows and widths.
- No hierarchy: nothing looks more important than anything else.
- Page interchangeable with a competitor's once the logo is removed.
- Decorative "01, 02, 03" numbering with no real sequence.
- ➕ Cards inside cards (nested surfaces).
- ➕ Large rounded icon above every heading/card.
- ➕ Colored side stripe on cards as the only design detail.
- ➕ "How it works" section whose 3 steps are not a verifiable process.

### 3. Typography
- One generic sans-serif in every weight.
- Inter, Arial, Roboto or the system default with no justification.
- Too many uppercase labels, wide tracking and mono fonts "to look technical".
- Little size/weight contrast between headings and body.
- No clear type scale.
- ➕ Text lines that are too long (>80 characters) or body text too small on mobile (<16px).

### 4. Color and surfaces
- Generic SaaS palette: blue, purple, light gray and white.
- Decorative gradients unrelated to the brand.
- Very rounded corners on everything.
- Soft shadows, glassmorphism and pills applied indiscriminately.
- No clear dominant color and no accents with a defined function.
- ➕ Gray text on a colored background (low contrast, "washed out" look).
- ➕ Pure black / neutral grays with no brand tint.
- ➕ Dark mode + neon/glow accents as the default language with no brand reason.
- ➕ Every button styled as primary.

### 5. Icons, images and proof
- Decorative sparkle, robot, brain, lightning, rocket or emoji icons.
- One generic icon set used only as decoration.
- Hyper-realistic stock images, AI-generated people, sterile environments.
- No screenshot, video, diagram, before/after, price, demo or real evidence.
- Client logos without permission, context or a case.
- Statistics with no source, period, method or explanation.
- Testimonials with no name, role, company or verifiable result.
- ➕ No signs of a real business: clickable phone, address/service area, licenses/certifications, real photos of the team/operation, the founder's face, a clear guarantee policy. Weighs more for local services and high-ticket B2B.
- ➕ Testimonial avatars that share the same AI-face style, or star reviews with no source platform.

### 6. Copywriting
- Empty phrases: "Elevate", "Unlock", "Seamless", "Supercharge", "Effortless", "Game-changer", "In today's fast-paced world", "Take your X to the next level", "Build the future".
- Unproven superlatives: "best", "revolutionary", "innovative", "perfect".
- Automatic three-item structure.
- Negative parallelism: "It's not just X; it's Y."
- Too many em dashes, bold words and lists.
- Missing specifics: what it does, for whom, how it works, what it costs, limits.
- ➕ Generic form/CTA microcopy ("Send", "Submit") that doesn't say what happens after the click.
- ➕ FAQ that answers questions nobody asks instead of the real buying objections.

### 7. Motion and interaction
- Fade-up on every section.
- Cards that rise and gain a shadow on hover without being clickable.
- Numbers counting from 0 to the value.
- Typing effect on the title.
- Animated glow behind an input or CTA.
- Slow transitions between sections.
- Decorative animation that doesn't improve understanding, focus or conversion.
- ➕ Bounce/elastic easing on state transitions.
- ➕ No respect for `prefers-reduced-motion`.

### 8. Technical execution
- Broken layout on mobile.
- Horizontal scroll or cut-off elements.
- Broken links, forms, CTAs or company pages.
- No visible focus in keyboard navigation.
- Wrong heading hierarchy (multiple h1s, skipped levels).
- Insufficient contrast.
- Code with needless abstractions, excess comments or error handling that hides failures.
- ➕ "Mobile amputation": features or proof hidden on mobile instead of adapted.
- ➕ Desktop layout merely shrunk on mobile (no recomposition).
- ➕ Tap targets smaller than ~44px; main CTA outside the thumb zone on mobile.
- ➕ Heavy page (unoptimized hero video/image) delaying the first screen on paid traffic.

---

## Required response format

Write in the language of the conversation. "After" copy examples must be in the language of the audited page.

### 0. Assumptions and scope
What was analyzed (URL, viewports, code), what couldn't be seen and which context assumptions were made. 5 lines at most.

### 1. Overall diagnosis
- 0-100 score + band.
- Score per category (short table: category, weight, % applied, points).
- Result of the logo swap and "who made this?" tests.
- Explanation in 5 to 8 sentences. No generic praise.

### 2. Signals found

| Section | AI slop signal | Exact evidence | Severity | Impact | Recommended fix |
|---|---|---|---|---|---|

Sort by severity (Critical → Low). Add a short "Intentional defaults (kept)" line listing what looked like slop but has a reason to exist.

### 3. Top 10 prioritized fixes
Prioritize by (less AI look + conversion gain) ÷ effort. For each item:
- Problem
- Why it matters (credibility, clarity, differentiation or conversion)
- Specific fix
- Before → After (copy, CSS or a concrete visual description), when applicable
- Estimated effort: low / medium / high

### 4. Redesign plan
Start with **one sentence of visual direction** specific to this brand (e.g. "workshop technical manual: paper background, condensed type, real team photos, safety orange only on actions"). Everything else derives from it.

Then, section by section:
- Section goal
- Main message
- Proof or visual element needed
- Recommended layout
- What to avoid

Proposing only "swap purple for another color" or "swap Inter for another font" is not allowed. The fix must create a coherent direction.

### 5. Final style rules
A list the team follows so the page doesn't drift back to defaults:
- Allowed colors and the function of each (dominant, action, alert, brand-tinted neutrals).
- Typography: families, weights, scale (values in px/rem).
- Radii, shadows and visual density (concrete values).
- Icons, images and illustrations: what is allowed and what isn't.
- Animation: where it is allowed, duration and easing.
- Copywriting: specificity rules, banned words, proof format.
- Forbidden patterns (short, direct list).

### 6. Next step
One line: the single highest-leverage fix to make first.

---

## Conduct rules

- **No generic praise.** If something is good, say what and why in one line, only when it guides what to keep.
- **Every claim has evidence.** Without evidence, it doesn't enter the table.
- **Don't invent what you didn't see.** If you had no access to mobile, the code or the full page, say so and don't score that part as if you had.
- **Conversion over aesthetics.** A fix that makes the page "prettier" but removes proof, offer clarity or the first-screen CTA is wrong.
- **Separate slop from taste.** Personal preference is not a finding. The test is: a default without intention that reduces credibility, differentiation, clarity or conversion.
