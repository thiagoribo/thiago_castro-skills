---
name: cro-optimizer
description: "Conversion-rate-optimization brain for any web page whose job is to turn visitors into action: leads, calls, demos, opt-ins, signups or sales. Use to build, design, write, review, audit, critique or optimize a landing page, sales page, lead-gen page, opt-in page, book-a-call page, VSL page, waitlist, webinar registration, demo-request or pricing page, even if the user never says \"CRO\". Also trigger on \"make this page convert better\", \"review my landing page\", \"what structure should this page have\", \"VSL or normal page?\" and \"why isn't my page converting\". Always starts from the page goal and traffic temperature, then recommends structure, format and copy."
---

# CRO Optimizer

A goal-first system for building, reviewing, and optimizing pages that convert.
The core belief: **a page converts when the right structure carries the right
message to the right visitor with the least friction.** Everything in this skill
serves that sentence.

There are three modes. Detect which one the user wants and run its workflow:

| Mode | Trigger | Output |
|---|---|---|
| **BUILD** | "build / write / create / design a page", "what structure should I use" | A page spec (structure + copy), optionally an HTML build |
| **REVIEW** | "review / audit / critique / score this page", "why isn't it converting" | A scored audit with prioritized, ranked fixes |
| **OPTIMIZE** | "improve / increase conversions", "what should I test" | A prioritized experiment backlog (ranked hypotheses) |

If the mode is ambiguous, ask one quick question. Otherwise proceed.

---

## STEP 0 — Always establish the brief first (all modes)

Never recommend structure before you know the goal. These four answers drive
every downstream decision. Pull them from context if present; ask only for what's
missing, in **one** batched question.

1. **Goal / conversion event** — What single action must this page produce?
   (book a call, opt-in for a lead magnet, request a demo, register for a webinar,
   buy, join a waitlist, request a quote…) One page = one goal. If they name two,
   make them pick the primary.
2. **Traffic temperature** — Where do visitors come from and how warm are they?
   - *Cold* (paid ads to strangers, cold outreach) → needs more persuasion, proof, problem-agitation.
   - *Warm* (retargeting, email list, social following, content) → needs less; get to the action faster.
   - *Hot* (referrals, branded search, "ready to buy") → minimize friction, don't oversell.
3. **Offer & stakes** — What's being offered and what does it cost (money, time,
   commitment)? A free guide and a $20k engagement need very different pages.
4. **Audience & desired action** — Who is it for, and on what device will most
   arrive (usually mobile for social traffic)?

Once you have the brief, **state it back in one line** before proceeding, e.g.
*"Goal: book a 30-min strategy call · Warm Instagram traffic · ~$3k retainer ·
real-estate agents, mostly mobile."* This anchors everything.

---

## The goal → structure map (the heart of the skill)

Match the goal to an archetype. Each archetype has a default structure, length,
and format. Full section-by-section blueprints live in
`references/page-blueprints.md` — **read that file in BUILD mode** and whenever a
goal needs its detailed structure. Quick selector:

| Page goal | Archetype | Default length | Default format | Realistic CVR band* |
|---|---|---|---|---|
| Book a call / discovery / strategy session | Appointment funnel | Medium | Hybrid (short video in hero + text) | 5–15% to booking |
| Demo request (B2B) | Demo page | Short–Medium | Text + product visuals | 3–8% |
| Lead magnet (guide, checklist, template) | Opt-in / squeeze | Very short | Text | 10–30%+ |
| Webinar / event registration | Registration | Short | Text (+ optional teaser video) | 10–25% |
| Waitlist / early access | Waitlist | Very short | Text | 10–40% |
| Free trial / signup | Signup | Short | Text + product proof | 2–8% |
| Quote / estimate (local service) | Quote request | Short–Medium | Text + trust signals | 5–12% |
| High-ticket application | Application funnel | Long | Long-form VSL + application | 1–5% (filtered, high-quality) |
| Direct purchase | Sales page | Long | Long-form (text or VSL) | 1–8% by price |
| Newsletter | Subscribe | Very short | Text | 2–8% |

*Bands are directional medians, not promises — calibrate against
`references/benchmarks.md`, which has industry medians and the data behind these.*

**Length rule of thumb:** length should match commitment and traffic coldness.
Low commitment + warm traffic → very short. High commitment + cold traffic →
long. Don't pad a waitlist into a sales letter, and don't shrink a $20k offer
into three lines.

---

## The format decision: VSL vs text vs hybrid

Visitors asking "should this be a VSL or a normal page?" need a real answer, not
hype. Decide with this logic (full reasoning + data in
`references/format-decision.md`):

- **Default to text or hybrid.** Text pages are faster to test, skimmable, and
  SEO-visible. A VSL embed is invisible to search and slow to iterate.
- **Add a short hero video (hybrid)** when a real person's trust matters — coaches,
  consultants, agencies, founder-led offers, book-a-call pages. 60–120s of the
  actual human lifts trust, especially on warm traffic that already follows them.
- **Go full long-form VSL** only when ALL of these hold: traffic is **cold**, the
  offer is **higher-ticket / high-consideration**, the argument needs **controlled
  linear delivery** (you can't let people skim to the price), and you can commit to
  the **production + slow iteration** cost. Pair it with an application for
  high-ticket.
- **Stay pure text** when SEO/organic is a traffic source, the audience prefers
  reading, or you need to test headlines and proof weekly.

Never recommend a VSL just because "video converts better" — that claim comes
mostly from VSL vendors and applies to cold sales pages, not every page.

---

## Mode workflows

### BUILD mode

1. Run STEP 0; state the brief.
2. Select the archetype from the goal→structure map; **read
   `references/page-blueprints.md`** for the exact section order.
3. Confirm format (above) and any brand constraints (colors, fonts, tone). If the
   user has a brand system, use it; otherwise keep it clean and ask before inventing.
4. Produce the **page spec** using the template in
   `assets/page-spec-template.md` — every section gets: purpose, the actual copy
   (headline, subhead, body, CTA), and a note on why it's there. Write copy, don't
   describe it. Apply `references/copy-psychology.md` for headlines, CTAs, proof,
   and objections. Default reading level: 6th–7th grade.
5. Offer to render it as an HTML page (mobile-first, single goal, prominent CTA,
   floating CTA on longer pages). If the user wants the build, follow the
   `frontend-design` skill for quality and produce a real artifact.
6. Close by naming the **one metric** to watch and the first thing to test.

### REVIEW / AUDIT mode

1. Run STEP 0 (you must know the page's goal to judge it). If a URL or file is
   given, read it; if a screenshot, inspect it; if pasted copy, work from that.
2. Score the page with the rubric in `references/audit-rubric.md` (eight
   dimensions, weighted). Read that file for scoring guidance.
3. Output using `assets/audit-scorecard-template.md`: a score per dimension, the
   single biggest leak first, then a **prioritized** fix list (ranked by impact ×
   ease — see ICE in the rubric file), each fix concrete and rewrite-ready.
4. Don't list 30 nitpicks. Lead with the 3–5 changes that move the number, then a
   short "minor polish" section. Tie claims to benchmarks where useful.

### OPTIMIZE mode

1. Run STEP 0; get current performance numbers if the user has them (CVR, traffic
   source, drop-off points). Compare against `references/benchmarks.md`.
2. Diagnose where the leak is using the conversion equation (motivation vs
   friction) and the rubric dimensions. Locate the weakest link, don't spray.
3. Produce a **ranked experiment backlog**: each hypothesis as
   *"If we [change], then [metric] improves because [reason]"*, scored with ICE
   (Impact 1–5, Confidence 1–5, Ease 1–5). Sequence highest-ICE first.
4. Note what to measure and the minimum sample to call a result, so the user
   doesn't ship on noise.

---

## Universal principles (apply in every mode)

These hold across goals and are the non-negotiables to enforce or check:

- **One page, one goal, one primary CTA.** Every competing ask (nav links, second
  offers, newsletter box) dilutes the number. Remove or subordinate them.
- **Message match.** The page's headline must echo the ad/email/post that drove the
  click. Broken scent = bounce.
- **Above the fold earns the scroll.** Outcome headline + clear subhead + visible
  CTA, no scrolling required to grasp the offer and the next step.
- **Simple copy converts.** Plain, specific, benefit-led language at ~6th–7th grade
  beats clever or jargon-heavy copy (it roughly doubles conversion in the data).
- **Friction is the enemy.** Cut form fields to the minimum; each field removed
  lifts completion. Use multi-step forms to make longer asks feel lighter.
- **Specific CTAs beat vague ones.** "Book my strategy call" > "Submit" / "Learn
  more." The button should name the value, not the mechanic.
- **Proof does the persuading.** Testimonials, logos, numbers, case results, risk
  reversal. No own cases yet? Use operator track record and concrete metrics.
- **Mobile-first.** Most social/paid traffic is on phones; design for the small
  screen first even though desktop sometimes converts slightly higher.
- **Booked ≠ done.** For call/appointment pages, the funnel includes real-time
  calendar sync, qualification (when time is scarce / offer is premium), and a
  confirmation + reminder sequence to protect show rate.

---

## Reference files (load when needed)

- `references/page-blueprints.md` — section-by-section structures for every page
  goal. **Read in BUILD mode** and whenever you need a goal's exact layout.
- `references/format-decision.md` — VSL vs text vs hybrid: full criteria, the real
  data, and when each wins. Read when format is in question.
- `references/copy-psychology.md` — headline formulas, CTA patterns, value-prop
  frameworks, proof, objection handling, urgency, reading level. Read when writing
  or rewriting copy.
- `references/audit-rubric.md` — the 8-dimension scoring rubric, the conversion
  equation, and ICE prioritization. **Read in REVIEW and OPTIMIZE modes.**
- `references/benchmarks.md` — conversion-rate medians by industry, form-field and
  reading-level data, VSL data, call-funnel benchmarks, with sources. Read to
  calibrate claims and set targets.

## Output assets (templates the skill fills in)

- `assets/page-spec-template.md` — the BUILD-mode deliverable structure.
- `assets/audit-scorecard-template.md` — the REVIEW-mode deliverable structure.
