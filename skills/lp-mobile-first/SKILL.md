---
name: lp-mobile-first
description: "Mobile-first rules for landing pages: what the first mobile screen must show, thumb-friendly CTAs and tap targets, readable typography, mobile form design and a device-audit workflow. Use when a landing page will receive mobile traffic (paid social, Instagram, Meta Ads, WhatsApp) and the user is designing, building, reviewing or fixing it, even if they never say \"mobile\". Also trigger on \"responsive\", \"thumb zone\", \"tap target\", \"above the fold on mobile\", \"sticky CTA\" and \"broken on my phone\". Mobile ergonomics only: load speed belongs to lp-page-speed, section order to lp-structure."
---

# LP Mobile First — designed for the thumb, not shrunk from desktop

Most landing page traffic from paid social arrives on a phone. Mobile-first
means the page was **decided** at phone size — not a desktop layout squeezed
down. This skill owns the ergonomics: what fits the first screen, what the
thumb can hit, what the eye can read, and what the form asks.

**Scope discipline:** load speed → lp-page-speed. Section order/content
hierarchy → lp-structure. This skill judges how the page *feels in one hand*.

## The reference viewport

Design and audit at **390 × 844** (iPhone 14/15 class) as the primary frame,
sanity-check at 360 × 800 (common Android). If it works at 360px wide, it
works everywhere.

---

## The mobile fold contract

On the first screen, **without scrolling and without rotating**, the visitor
must be able to answer three things and act:

1. **What is this?** — headline fully visible (no truncation, no tiny type)
2. **Why should I care?** — subhead or one proof element visible
3. **What do I do?** — the primary CTA button fully visible and tappable

Rules that make the contract hold at 390 × 844:

- Headline ≤ 2 lines at its mobile size (~28–36px). If it wraps to 3+, the
  headline is too long for mobile — cut words, don't shrink the font.
- The desktop hero image usually cannot come along. Options in order of
  preference: move it below the CTA, crop to a tight vertical detail, or drop
  it on mobile. **Never** let an image push the CTA below the fold.
- Sticky top bars, cookie banners, and WhatsApp bubbles all eat fold pixels —
  budget for them or remove them.
- Test the contract literally: screenshot at 390 × 844 and check the three
  answers + CTA are all visible.

## Thumb & tap rules

- **Tap targets ≥ 44 × 44px** (48px preferred), with ≥ 8px spacing between
  adjacent targets. Applies to buttons, links, form fields, FAQ accordions.
- **Primary CTA: full-width** (with 16–20px side margins), 52–56px tall,
  in the page's highest-contrast color.
- **Sticky CTA** on any page taller than ~2 screens: a bottom-fixed bar with
  the primary button. Hide it while the hero CTA is on screen
  (IntersectionObserver) so it never doubles.
- Bottom half of the screen is the easy-thumb zone — primary actions live low;
  destructive/secondary links live high.
- No hover-dependent anything: hover states must have tap equivalents;
  tooltips become visible text.

## Reading rules

- **Body text ≥ 16px** (also prevents iOS auto-zoom on inputs), line-height
  ≥ 1.5, line length ≤ ~65 characters.
- Paragraphs of 1–3 sentences. A wall of text that looks fine on desktop is
  five screens of thumb-scrolling on a phone — cut or bullet it.
- Contrast ≥ 4.5:1 for body text (people read LPs outdoors, in sunlight).
- No horizontal scroll, ever: `<meta name="viewport"
  content="width=device-width, initial-scale=1">`, media/embeds at
  `max-width: 100%`, and no fixed-width elements wider than 360px.
- Tables become stacked cards or scrollable regions with a visible cue.

## Mobile form rules

Forms are where mobile conversions die. Enforce:

- **Fewest fields possible**; 4+ fields → multi-step with a progress cue
  (each step feels light; completion rises).
- Single column, labels above fields (never placeholder-only labels).
- Correct keyboards: `type="email"`, `type="tel"`, `inputmode="numeric"`;
  `autocomplete="name|email|tel"` so the phone autofills.
- Field height ≥ 48px, font ≥ 16px.
- Inline validation with a plain-language error next to the field — never an
  alert after submit.
- Brazil-specific when relevant: WhatsApp number capture with a masked
  `tel` input, or a direct `https://wa.me/55DDDNUMBER?text=...` CTA as the
  conversion action (often outperforms forms for BR local services).
- Click-to-call for local/urgent offers: `<a href="tel:+55...">`.

---

## AUDIT workflow (reviewing an existing page)

1. Open/emulate at 390 × 844 (Chrome DevTools device mode, or resize; real
   device when possible). If given code, read it; if a screenshot, inspect it.
2. Run the checklist and mark ✅ / ⚠️ / ❌:

```
MOBILE FOLD
[ ] Headline ≤ 2 lines, fully visible
[ ] Value graspable without scrolling (headline + subhead/proof)
[ ] Primary CTA fully visible above the fold
[ ] No banner/bubble eating the fold

THUMB
[ ] All tap targets ≥ 44px with ≥ 8px spacing
[ ] Primary CTA full-width, ≥ 52px tall, highest contrast on page
[ ] Sticky CTA present on long pages (and not duplicating hero CTA)

READING
[ ] Body ≥ 16px, line-height ≥ 1.5
[ ] No horizontal scroll at 360px width
[ ] No text-in-image that becomes unreadable on phone
[ ] Sections scannable (short paragraphs, bullets)

FORM
[ ] Minimal fields / multi-step if long
[ ] Correct input types + autocomplete
[ ] Labels visible, inline validation
[ ] (BR) WhatsApp/tel path when it fits the offer
```

3. Report: **biggest mobile leak first** (one paragraph — what breaks, why it
   costs conversions, the exact fix), then the checklist table, then fixes
   ranked by Impact × Ease. Every fix must be implementation-ready (the actual
   CSS/HTML change or layout decision, not "improve mobile experience").
4. Flag out-of-scope findings in one line each: slow load → lp-page-speed;
   missing/misordered sections → lp-structure; weak headline → lp-hero-copy.

## BUILD workflow (new page)

Design mobile-first literally: write the mobile fold first (headline, subhead,
CTA at 390px), then the mobile flow of every section, and only then expand to
desktop (`min-width` media queries — mobile styles are the default, desktop is
the enhancement). Deliver the fold contract check as part of the handoff.
