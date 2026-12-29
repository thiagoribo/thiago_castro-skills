---
name: high-converting-landing-pages
description: "Plan, write, design, build and audit high-converting landing pages (lead generation, sign-up, demo or consultation, recruiting, partner or referral pages) using evidence-based CRO patterns for structure, hero, message match, readability, visual hierarchy, spacing and typography, social proof, CTA, forms, speed and mobile. Use whenever the user wants to create, wireframe, write copy for, redesign, review, critique, 'roast' or optimize a landing page, squeeze page, lead-capture page or campaign page, even for 'make a page for this ad', 'why isn't my page converting' or 'what should the form ask'. Also use before writing HTML for a marketing or conversion page."
---

# High-Converting Landing Pages

A landing page has one job: get **one audience** to take **one action**. Everything in this skill serves that principle. When in doubt about including an element, ask: "does this help the visitor decide to act, or is it an exit?"

## How to use this skill

First identify the mode of the request:

- **Create** (new page, wireframe, copy, HTML) → follow the creation flow below.
- **Audit** (review, critique, "why isn't it converting") → go straight to `references/audit-checklist.md` and use the scoring rubric.
- **Single question** (only the hero, the form or the CTA) → read only that topic's reference.

Read the references on demand. Don't load them all at once.

| Topic | File | When to read |
|---|---|---|
| Archetypes and section order | `references/structure.md` | Whenever you plan a page |
| Hero, headline, message match, readability | `references/hero-and-messaging.md` | When writing any copy |
| Visual hierarchy, the fold, reading patterns | `references/visual-hierarchy.md` | When designing layout or HTML |
| Spacing, typography, white space, measurements and CSS tokens | `references/spacing-typography.md` | For any wireframe with measurements, HTML/CSS or visual review |
| Social proof and anxiety reducers | `references/social-proof.md` | When building a proof or objections section |
| CTA (copy, design, repetition) | `references/cta.md` | When defining buttons |
| Forms (fields, multi-step, UX) | `references/forms.md` | Every page with a form |
| Speed, mobile, technical | `references/performance-mobile.md` | When building HTML or auditing |
| Visual references and galleries | `references/visual-references.md` | When the user wants examples or inspiration |
| Evidence, numbers and confidence level | `references/evidence.md` | Before citing any statistic |
| Audit rubric | `references/audit-checklist.md` | Reviews and final QA before publishing |

## Creation flow

### 1. Conversion brief (before any copy)

Answer these questions. Use what is already in the conversation, and ask only what is missing and decisive (2–3 questions at most):

1. **What is the single action?** (fill in a form, book a call, apply, download). If the user lists several, pick the main one and move the others to the thank-you page.
2. **Who is the visitor and where do they come from?** (Meta ad, Google, email, LinkedIn, organic). Get the exact text of the ad or email if it exists: it defines the headline (message match).
3. **Traffic temperature:** cold (doesn't know you), warm (knows the problem or brand), hot (already wants it).
4. **Weight of the decision:** how much commitment does the action require? (e-book = low; hosting a program, changing jobs, hiring = high).
5. **Main objection:** what would make this person NOT act? (time, risk, trust, cost, "is this for me?").
6. **Available proof:** real named testimonials, numbers, logos, real photos, credentials.

### 2. Choose the archetype

Use the matrix in `references/structure.md`. General rule: the colder the traffic and the heavier the decision, the longer the page and the more steps in the form. Hot traffic + light action = short page.

### 3. Write the copy in the visitor's decision order

Hero → immediate proof → problem → solution/benefits → how it works → deep proof → objections/FAQ → final CTA. Details and formulas are in `references/hero-and-messaging.md`.

Non-negotiable copy rules:
- The headline repeats the promise and words of the place the visitor came from.
- A concrete result, not a category ("Get your store live in 14 days" > "Ecommerce solutions").
- 5th–7th grade reading level (US). Run `scripts/readability.py` on the final copy.
- Cut generic adjectives every competitor uses ("innovative", "seamless", "powerful", "world-class").
- One idea per section. Each section title must work alone (visitors read only the titles).

### 4. Design the layout

Follow `references/visual-hierarchy.md` and `references/cta.md`:
- No navigation menu, no exit links (1:1 attention ratio). Logo with no link, or linking to the top.
- One primary CTA, same copy, repeated every 1–2 screens on long pages.
- Social proof within one scroll of each CTA.
- Mobile first: most traffic comes from phones.
- Use the spacing system and type scale in `references/spacing-typography.md` (8 px grid, body ≥ 16 px, lines of 50–75 characters, internal space always smaller than external).

If you generate HTML, combine this with an available frontend or design skill for the aesthetics. This skill defines the conversion architecture and the content.

### 5. Form

Follow `references/forms.md`. In short: ask only what the next step really requires; one column; labels above fields; inline validation. For heavy decisions or 5+ fields, use multi-step, starting with easy questions and leaving contact details for last.

### 6. Post-conversion

Every page needs a thank-you page or success state that says what happens now, when, and what the optional next step is (book, share, follow). It is the place for the secondary actions you removed from the landing page.

### 7. Final QA

Run the quick checklist in `references/audit-checklist.md` before delivering. Tell the user what to A/B test first (usually the headline, then the offer/form, then the proof).

## Delivery format

When delivering a landing page (copy or wireframe), adapt this structure:

```
## Brief
Single action · Audience · Traffic source · Temperature · Main objection

## Wireframe (section by section)
[S1 Hero] Headline / Subheadline / CTA / Visual / Short proof
[S2 ...]  ...

## Final copy
(ready-to-use text per section)

## Form
Fields, order, steps, microcopy

## Thank-you page

## What to test first (A/B)
1. ...
```

When delivering an audit, follow the format in `references/audit-checklist.md` (score per area + fixes in order of impact, with before/after).

## Care with numbers

Many "landing page statistics" circulate without a source. Before citing a number to the user, check `references/evidence.md`, which separates solid data (Unbounce, Nielsen Norman Group, Google, Baymard/CXL) from aggregator numbers. Present isolated A/B results as "one test showed", not as law. The final recommendation is always: test it on your page, with your traffic.
