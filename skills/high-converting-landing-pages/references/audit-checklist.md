# Landing page audit

## How to run it

1. Get the page (URL → fetch/read; screenshot → analyze; HTML/copy → read). If possible, also ask for the traffic source and ad text, audience, desired action and current conversion rate.
2. Look at it first as a visitor on **mobile**: what do I understand in 5 seconds?
3. Score the 10 areas below (0–2 each; total 20).
4. Deliver fixes **in order of impact**, with a concrete before/after. Start with message and offer problems, not button color.

## Rubric (0 = missing/wrong, 1 = partial, 2 = good)

| # | Area | Questions |
|---|---|---|
| 1 | Focus | One action? No menu or exit links? One audience? |
| 2 | Message match | Does the headline repeat the ad/email promise? Is the visual consistent with the ad? |
| 3 | Hero | In 5 s: what is it, for whom, why act? Headline = concrete result? Does the subheadline qualify? |
| 4 | Copy clarity | ≤ 7th grade level? No jargon or generic adjectives? Do section titles carry the argument? |
| 5 | Argument | Does the order answer the visitor's questions (problem → solution → how it works → proof → objections)? Does the length fit the weight of the decision? |
| 6 | Social proof | Proof at the top AND near the CTA? Real names, photos, numbers? |
| 7 | CTA | Value copy (not "Submit")? Highest contrast on the page? Repeated consistently? Anxiety reducer below? |
| 8 | Form | Only what is necessary? Multi-step if 5+ fields or a heavy decision? One column, labels above, inline validation? |
| 9 | Mobile, speed and breathing room | CTA on the first mobile screen? Targets ≥ 44 px? LCP < 2.5 s? Nothing covering the CTA? Body ≥ 16 px, lines ≤ 75 characters, consistent spacing (see `spacing-typography.md`)? |
| 10 | Post-conversion and measurement | Thank-you page with a next step? Conversion event and UTMs captured? |

Reading the score: 17–20 great (optimize with tests); 12–16 solid with gaps; 7–11 structural problems; 0–6 redo from the brief.

## Audit delivery format

```
## Summary (3 lines)
Score X/20 · Biggest problem · Biggest opportunity

## Score per area
(table with the score and a 1-line justification)

## Fixes in order of impact
1. [Problem] → [Why it matters] → Before: "..." / After: "..."
2. ...

## What to test first (A/B)
1. Hypothesis: If we change X to Y, we expect Z because ...
```

## Quick QA checklist (before publishing)

- [ ] One action, one audience, no exit links
- [ ] Headline matches the source ad/email
- [ ] 5-second test passed by an outsider
- [ ] Readability ≤ 7th grade (`scripts/readability.py`)
- [ ] Social proof at the top and near each CTA, with real names
- [ ] Single CTA, value copy, highest contrast, repeated
- [ ] Anxiety reducer below the button/form
- [ ] Form: minimum necessary fields, labels above, inline validation, right mobile keyboard
- [ ] Mobile: CTA on the first screen, sticky CTA, nothing covering it
- [ ] Visual checklist in `spacing-typography.md` passed
- [ ] PageSpeed mobile green or close; optimized images
- [ ] Thank-you page with next step and timing
- [ ] Conversion event, UTMs and hidden fields working (test by submitting a lead)
- [ ] Legal links (privacy) present and discreet
