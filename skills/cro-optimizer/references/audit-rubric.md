# Audit rubric — scoring & prioritization

Use in REVIEW (score a page) and OPTIMIZE (find the leak, rank tests).

## The conversion equation (mental model)
A visitor acts when **motivation × clarity × incentive > friction × anxiety**.
- Raise: motivation (relevance, desire), clarity (instant comprehension), incentive
  (the value of acting), proof, urgency.
- Lower: friction (steps, fields, effort, load time), anxiety (risk, distrust,
  confusion).
Most "low conversion" problems are a clarity or friction problem before they're a
copy problem. Find the heaviest weight and fix that first.

## The 8 dimensions (score each 1–5)

| # | Dimension | What you're judging | Weight |
|---|---|---|---|
| 1 | **Clarity** | Can a stranger grasp the offer + next step in 5s? Headline, value prop, comprehension. | ×3 |
| 2 | **Relevance / message match** | Does the page match the traffic source and audience intent? | ×2 |
| 3 | **Motivation / desire** | Outcome framing, emotional resonance, "what's in it for me." | ×2 |
| 4 | **Proof / trust** | Testimonials, logos, numbers, credibility, risk reversal. | ×3 |
| 5 | **Friction** | Form length, steps, effort, page speed, cognitive load. (5 = low friction) | ×3 |
| 6 | **Focus** | One goal, one primary CTA, distractions removed (nav, competing asks). | ×2 |
| 7 | **CTA strength** | Specificity, prominence, placement, repetition. | ×2 |
| 8 | **Mobile / technical** | Mobile layout, speed, tap targets, no broken booking/form. | ×2 |

**Score:** sum(rating × weight) ÷ max (95) × 100. Report as a % and a band:
- 80–100: strong, optimize at the margins.
- 60–79: solid base, clear leaks to fix.
- 40–59: structurally compromised; rebuild key sections.
- <40: rebuild — wrong structure or broken fundamentals.

Always identify the **single lowest weighted dimension** as the primary leak and
lead the report with it.

## Prioritizing fixes — ICE
Score each recommended change:
- **Impact** (1–5): how much it could move the conversion number.
- **Confidence** (1–5): how sure you are it will help (evidence/benchmarks).
- **Ease** (1–5): how cheap/fast to implement (5 = trivial).
ICE = sum (max 15). Sequence highest first. Lead with high-impact + high-ease
"do these today" wins; park high-impact/low-ease as "bigger bets."

## Output discipline
- Lead with the biggest leak and the 3–5 fixes that move the number. Don't bury the
  signal under 30 nitpicks.
- Every fix must be **concrete and rewrite-ready** — give the actual replacement
  headline/CTA/section, not "improve the headline."
- Separate "move the number" from "minor polish."
- Where useful, anchor to `benchmarks.md` ("this form has 9 fields; cutting to 4
  has been associated with large completion lifts").

## Common high-impact leaks (pattern library)
- Headline describes the company/product, not the visitor's outcome.
- More than one competing CTA / goal on the page; nav left in place.
- Value prop not graspable above the fold; CTA below the scroll.
- Form too long; phone required without a reason; single-step when it should be
  multi-step.
- Weak or absent proof; no risk reversal.
- Copy too sophisticated (jargon, long sentences).
- Message mismatch between ad and page.
- For call pages: no qualification (low-quality bookings) OR too much friction
  before the calendar; no reminder sequence (no-shows).
- Slow load / poor mobile layout.
