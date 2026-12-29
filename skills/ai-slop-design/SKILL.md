---
name: ai-slop-design
description: "Detects and prevents the AI look in design: landing pages, websites, images, ads, flyers, logos and slides. Quick diagnosis, 0-100 audit, clean build and project rules. Use for 'does this look AI-made?', 'audit this landing page', 'remove the AI look', 'AI slop'."
---

# AI Slop Design

Finds, proves and fixes what makes a design look generated on autopilot, and shows what that costs in credibility and conversion. For text (copy), use the `ai-slop` skill.

## Principles

1. **One isolated signal is not slop.** Slop is a pile-up of default choices without intention. The question for each signal: did someone choose this, or did it come on autopilot?
2. **Fake credibility comes first.** An invented number, logo, testimonial or badge deceives the customer. Everything else only makes the page generic.
3. **The famous signals are fading and the structural ones stay.** Purple is increasingly rare. Messy spacing, weak hierarchy, competing buttons and untouched default kits are still common. Don't approve a page just because it isn't purple.
4. **Banning is not enough.** Ban purple and you get cream with a serif, or emerald green. Always say what to use instead, taken from the brand.
5. **Polish doesn't fix a weak idea.** People complain more about lack of effort and meaning than about visual errors.
6. **Conversion over aesthetics.** A fix that removes proof, offer clarity or the first-screen CTA is wrong.
7. **Never accuse.** Every signal also appears in human work. Say "looks AI-made", never "was made by AI".

## Choose the mode

| Request | Mode | Read first |
|---|---|---|
| "Does this look AI-made?", quick page review | **A. Quick diagnosis** | `references/web.md` |
| "Audit this", score, conversion impact, redesign plan | **B. Full audit** | `references/web.md` |
| Create or redesign a page, ad, slide or logo | **C. Clean build** | `references/web.md` or `references/images-and-assets.md` |
| Rules for DESIGN.md, CLAUDE.md or a project | **D. Project rules** | `references/web.md` |
| Finished image, photo, ad, flyer, carousel, logo or slide | **E. Asset review** | `references/images-and-assets.md` |

If unsure between A and B, do A and offer B in one line. If the page has images that may be AI-made, also use the visual-errors part of `references/images-and-assets.md`.

---

## Collect the page (modes A and B)

Never judge from memory or from a description alone.

- **URL with a browser:**
  1. Read `scripts/extractor.js` and run its contents in the page with the JavaScript tool. It returns part 1 and stores the rest. Ask for `__slop.p2`, `__slop.p3` and `__slop.p4` in separate calls, in the same batch, because the browser cuts long returns.
  2. Take screenshots of the full page in one batch. Part 4 reports height and viewport. Scroll in steps of 80% of the screen, at 0.5 scale. Scroll to the end first so that animations and images load.
  3. Check mobile (about 390px) if you can resize. If you can't, write "mobile not checked" and move on.
  4. Close the tab you opened.
- **URL without a browser:** fetch the page text and warn that the visual part is limited.
- **Screenshot:** read the image. If it shows only the first screen, ask for the full page.
- **Code:** read the files. Fonts, colors, radii, shadows and animations come from the CSS.

The extractor's numbers are clues, not a verdict. The reading table is in `references/web.md`. Confirm each one in the screenshot before reporting it.

## Quick tests (every mode)

1. **Logo swap:** with a competitor's logo, does the page still make sense? Then it is generic.
2. **One action:** does the first screen have a single main action?
3. **Why:** can the brand explain the color and the font?
4. **Proof:** is every number, logo, testimonial and badge real and verifiable?
5. **Reality:** does the real product, team or place appear?

## Intent filter

For each signal, look for a reason tied to the brand, the audience or conversion. If it is visible or documented, drop the signal or lower its severity and record it as "kept on purpose". Personal preference is not a finding. Fake credibility and technical errors don't go through this filter.

---

## Mode A: quick diagnosis

Start with the answer in one sentence. Then list only the signals that are **present**, from highest to lowest impact:

| # | Signal | Where (exact evidence) | Weight | Fix in one sentence |
|---|---|---|---|---|

- **Exact evidence:** literal text, hex, px, class or count. "'✨ New' pill above the H1" works. "In some places" doesn't.
- **Weight:** Strong, Medium or Light, by how much the signal pulls this page toward the AI look.

Close with three lines:
- The 3 that give it the strongest AI look, and why.
- What looks like a brand choice and should stay.
- What couldn't be checked.

If the person asks for the complete list, show every signal with Yes, No or Can't tell.

## Mode B: full audit

1. **Context.** Infer from the page what it sells, to whom and what the main action is. Ask only what changes the diagnosis, 5 questions at most. The most valuable: where does the traffic come from, and which promise earned the click? With no answer, proceed and list the assumptions.
2. **Inventory.** One factual line per section, before judging.
3. **Scan** against `references/web.md`, with exact evidence.
4. **Intent filter** and quick tests. If the page fails the logo swap, the minimum score is 51.
5. **AI-look score (0 to 100, lower is better).** In each category apply 0, 25, 50, 75 or 100% of the weight:

| Category | Weight | 0% | 100% |
|---|---|---|---|
| Hero and first screen | 15 | Specific promise, visual proof, one action | Pill, highlighted word, empty subtitle, vague CTA |
| Layout and composition | 15 | Real hierarchy, varied rhythm, spacing scale | Identical sections, three cards, everything centered |
| Typography | 10 | Fonts with a reason, few sizes with clear jumps | Reflex font, flat hierarchy |
| Color and surfaces | 10 | Dominant color and an accent with a function | Gradient, glow, glass and shadow everywhere, or a cream kit with no brand |
| Images, icons and proof | 20 | Real product, verifiable proof | Invented proof, ornamental icons, AI people |
| Copy | 15 | What, for whom, how, how much | Lines that fit any competitor |
| Motion | 5 | Only where it helps | Fades everywhere, pulses, hover on non-clickable items |
| Technical execution | 10 | Solid mobile, contrast and links | Breakage, overflow, poor contrast, generator leftovers |

   Bands: 0-25 clear direction, 26-50 generic with some identity, 51-75 clear AI or template look, 76-100 severe pile-up. Mark a category you couldn't see as "not assessed". Recalculate over the remaining weights and say so.
6. **Severity.** Critical (breaks trust or function), High, Medium, Low. Fake or unverifiable proof, a broken CTA and a mobile bug are always Critical. Name the main impact: credibility, differentiation, clarity or conversion.

**Deliver in this order:**
1. Scope and assumptions (up to 5 lines).
2. Score, band, points per category and test results.
3. Table: Section, Signal, Evidence, Severity, Impact, Fix. One final line with what was kept on purpose.
4. Top 10 fixes by gain divided by effort, with before and after and effort (low, medium, high).
5. Redesign plan. One sentence of visual direction that belongs to this brand (e.g. "workshop manual: paper background, condensed type, team photos, orange only on actions"). Then, per section: goal, message, proof needed, layout, what to avoid. Swapping purple for another color is not a plan.
6. Style rules (mode D template).
7. Next step: the highest-leverage fix.

Write in the language of the conversation. Copy examples stay in the language of the page.

## Mode C: clean build

1. **Decide before generating:** colors, fonts, spacing scale, radii and photo style. "Modern" and "clean" decide nothing.
2. **Find references:** brand materials, product, place, customers and 1 or 2 sites the person admires, preferably outside the industry. With no reference, derive the direction from the business and say which one you assumed. Don't fall into the cream kit with a serif and terracotta, Claude's most common reflex.
3. **Build with these defaults**, unless the brand asks otherwise:
   - One dominant color and one accent, on a solid background. Three levels of text color, with 4.5:1 contrast for body text.
   - Fonts chosen for the brand. Few sizes, with clear jumps. Body text of 16px or more on mobile.
   - One spacing scale: tight inside a group, wide between groups.
   - Radii on a short scale, smaller on smaller elements.
   - Group with space before using a border, card or divider.
   - Sections in the order of the buyer's questions, with layouts that change with the content.
   - One solid button on the first screen. The secondary becomes a link or outline.
   - Specific titles, with no final period, eyebrow, pill or ornamental italic word.
   - Motion only in response to an action, respecting `prefers-reduced-motion`.
4. **Real proof and images.** If something is missing, leave a marked space such as "[real team photo]" and say so. Never invent a number, logo, testimonial, badge or product screen.
5. **Remove before adding:** one message, one action and one main visual per piece.
6. **Check the result** against the reference file you read. Every signal that stayed needs a reason.
7. On delivery, say in one line which choices were on purpose and what is left to fill in.

Landing page and CRO skills (structure, hero, mobile, speed) handle conversion. Use them together. Their strategy prevails, and this skill cleans up the execution.

## Mode D: project rules

Deliver the block filled in with what is known about the brand. Unanswered fields stay in brackets. Never invent.

```markdown
## Visual rules: [brand]
Direction in one sentence: [e.g. ...]

**Use**
- Dominant color [hex], accent [hex] only on actions, neutrals [hex], text in 3 levels [hex]
- Headings [font, weights], body [font]. Sizes: [list in px]
- Spacing: [4, 8, 16, 24, 48, 96]. Radii: [field, button, card]
- Photos: [product, team, place], real light, with signs of use
- One main button per screen. Button text: [verb + result]

**Only with an explicit brand decision**
- Gradient, gradient text, glass, blobs, neon on dark
- Cream background with serif and terracotta, reflex emerald green
- Pill above the title, eyebrow, italic word, mono font outside data
- Three identical cards, bento, card inside card, colored side stripe, 01/02/03 without a sequence
- Emoji or sparkle as an icon, uncustomized component kit
- Fade on every section, pulsing dot, scrolling logo strip, hover on a non-clickable item

**Never**
- Invented number, logo, testimonial, badge or screen
- Text generated inside an image, product altered by AI
- Generator leftovers ("Built with...", default favicon, placeholder)

Approved exceptions: [item and reason]
References: [links]
```

## Mode E: asset review

1. Open the image at the largest size possible. Crop and zoom into hands, small text, logos, product and background.
2. Follow `references/images-and-assets.md`: errors and product fidelity first, then finish, then the idea.
3. Answer with the verdict first: **Publish**, **Fix** or **Redo**. Then the table: Where, Problem, Severity, Fix.
4. A product different from what the customer receives, a false visual promise or a deformed logo is always **Redo** with a real photo or file.
5. If the image is correct but the idea is generic, say so and propose a specific idea.
6. In a batch, look at the pieces together: the same face, framing or layout only shows up that way.

## Conduct

- No evidence, no entry. What couldn't be seen is stated, not guessed.
- No generic praise. Point out what is good only when it guides what to keep.
- Don't redo the whole page when asked for a diagnosis.
