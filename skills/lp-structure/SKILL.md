---
name: lp-structure
description: "The canonical content hierarchy and structural checklist for landing pages that convert. Defines what sections a page must contain, in what order, and how to fix structural gaps, grounded in Hormozi's Value Equation and a 9-element sequence. Use to define, plan, order, audit or fix the sections or layout order of a landing page, even for \"what should my page have\" or \"is anything missing on this page\". Also trigger on \"page structure\", \"section order\", \"what sections do I need\", \"landing page layout\" and \"wireframe\". Structure only: for headline copy use lp-hero-copy, for load speed lp-page-speed, for mobile UX lp-mobile-first."
---

# LP Structure — the content hierarchy that converts

A landing page converts when its structure silently answers the visitor's four
questions **in the order the visitor asks them**. Everything in this skill
enforces that: right sections, right order, nothing missing, nothing competing.

**Scope discipline:** this skill judges *what sections exist and in what order*.
It does not write headline copy (lp-hero-copy), fix load speed (lp-page-speed),
or audit mobile ergonomics (lp-mobile-first). Flag those issues when seen, but
route them to their skill.

---

## The logic layer: the Value Equation

Every structural decision serves the visitor's four silent questions
(Hormozi's Value Equation). A page's structure is correct when each question is
answered *before* the visitor would abandon:

| Silent question | Value lever | Where the structure answers it |
|---|---|---|
| "What do I get?" | **Dream outcome** (maximize) | Hero headline + benefits section |
| "Can they actually deliver?" | **Perceived likelihood** (maximize) | Proof strip + detailed social proof + bio |
| "How long until I get it?" | **Time delay** (minimize) | Mechanism section + de-risking ("response in under 1 hour") |
| "How much work is this for me?" | **Effort & sacrifice** (minimize) | Mechanism ("3 simple pillars") + FAQ + CTA microcopy |

The companion mental model for diagnosis is the **conversion equation**:
a visitor acts when *motivation × clarity × incentive > friction × anxiety*.
Most "structure" problems are a clarity problem (the answer exists but arrives
too late) or an anxiety problem (proof and risk-reversal are missing or buried).

---

## The canonical 9-element sequence

This is the default order for a conversion-focused landing page. Deviate only
with a reason (see Adaptation rules).

| # | Section | Job | Non-negotiables |
|---|---|---|---|
| 1 | **Hero (above the fold)** | Answer "what do I get?" in 5 seconds | Outcome headline (4 Us) + ultra-specific subhead + **CTA visible without scrolling**. Never a welcome message, never the company name as headline. |
| 2 | **Authority bar** | Instant credibility, zero reading effort | Client/press logos, seals, or a one-line metric ("235+ schools served"). Sits immediately under the hero. |
| 3 | **Problem / education** | Make the visitor feel understood | Name the pain in the visitor's words. Short — agitate, don't lecture. Cold traffic gets more; warm traffic gets less. |
| 4 | **Benefits & mechanism** | Answer "how?" without complexity | 3 simple pillars max. Each pillar = benefit first, mechanism second ("which means you…"). This is where time delay and effort get minimized. |
| 5 | **Detailed social proof** | Answer "can they deliver?" | Testimonials with name/photo/role, before/after metrics, case results. Specific numbers > adjectives. Place at least one proof element next to the CTA/form. |
| 6 | **De-risking** | Lower the cost of saying yes | Guarantee, bonus, "no card required", and *what happens after the click* ("you'll get a reply in under 1 hour"). Often the single biggest unlock. |
| 7 | **About / bio** | Human connection + final credibility | Brief. Who is behind this and why they're qualified. Not a résumé — a reason to trust. |
| 8 | **FAQ** | Kill the last 4–6 objections | Mine real objections (price, time, "will it work for me", "is this a pitch", effort, trust). Confident, direct answers. |
| 9 | **Final CTA (footer)** | Capture the convinced reader | Repeat the primary CTA so nobody scrolls back up. Optional honest urgency. |

**Universal structural laws (apply to every page):**
- **One page, one goal, one primary CTA.** Navigation, second offers, and
  newsletter boxes dilute conversion — remove or subordinate them.
- **Message match.** Section 1 must echo the ad/email/post that drove the click.
- **Proof appears early AND deep.** The authority bar (early, skimmable) and the
  detailed proof section (deep, persuasive) are two different jobs — a page needs both.
- **CTA repetition.** After the hero, repeat the CTA after sections 5 and 6, and
  in the footer. On long pages, a sticky/floating CTA.
- **One idea per section.** If a section does two jobs, split it.

---

## Adaptation rules — when to compress or expand

Structure length must match **commitment asked × traffic temperature**:

| Situation | Structural adjustment |
|---|---|
| Low-ticket / low-commitment offer (free lead magnet, $27 product) | Compress to sections 1, 2, 4 (as bullets), 5 (one line), 9. Often everything above the fold. |
| Warm traffic (retargeting, email list, followers) | Shrink section 3 heavily; visitors already know the problem. Get to CTA faster. |
| Cold traffic (paid ads to strangers) | Full 9 elements. Expand 3 (problem) and 5 (proof). |
| Complex B2B service / high ticket | Full sequence + expand 6: specificity about delivery time and low client effort is the biggest B2B differentiator (the buyer must justify the decision to someone else). |
| Book-a-call pages | Insert "who this is for / not for" between 3 and 4, and "what you'll get on the call" before 5. Booking mechanism (form → calendar) replaces part of 9. |

---

## Mode A — BUILD (planning a new page's structure)

1. Establish the brief first — never prescribe structure blind. Pull from
   context; ask only what's missing, in one batched question:
   - **Goal**: the single conversion event (one page = one goal).
   - **Traffic temperature**: cold / warm / hot.
   - **Offer & stakes**: what it costs in money, time, commitment.
   - **Audience & device**: who, and mostly mobile or desktop.
2. State the brief back in one line ("Goal: book audit call · cold Meta traffic
   · $5k engagement · vocational school directors, mobile").
3. Output the structure as a **section-by-section spec**: for each section, its
   number, name, job, and 1–2 lines on what content fills it (not final copy —
   content *direction*). Apply the adaptation rules and say which ones fired.
4. Close with the top structural risk for this specific page (e.g., "cold
   traffic + high ticket: if section 5 proof is thin, nothing else saves it").

## Mode B — AUDIT (checking an existing page)

1. Establish the same brief (a structure can only be judged against its goal).
2. Walk the 9 elements as a checklist. For each: **present? in the right
   position? doing its job?** Mark ✅ / ⚠️ (present but weak/misplaced) / ❌ (missing).
3. Diagnose with the conversion equation: name the **single biggest structural
   leak first** — usually one of these patterns:
   - CTA below the fold / value prop not graspable without scrolling
   - Proof missing, generic, or buried below the fold entirely
   - More than one goal / competing CTAs / nav left in place
   - Headline describes the company, not the visitor's outcome (→ lp-hero-copy)
   - No de-risking anywhere — the yes feels expensive
   - Problem section missing on cold traffic (page assumes too much)
   - Sections out of order (FAQ before proof, bio before benefits)
4. Output format:
   - **Biggest leak** (one paragraph: what, why it costs conversions, the fix)
   - **Checklist table** (9 rows, status + one-line fix each)
   - **Fix priority**: rank fixes by Impact × Ease; "do today" vs "bigger bets".
     Every fix must be concrete and implementation-ready — name the section to
     add/move and what goes in it, never "improve the proof".
5. Don't bury the signal: 3–5 fixes that move the number, then a short "minor
   polish" list. Structural issues outside this skill's scope (slow load, tiny
   tap targets, weak headline wording) get one flag line pointing to the
   sibling skill.

---

## Reference benchmarks (to calibrate claims)

- Median LP conversion across industries: **~6.6%**; "good" starts **~11.4%**
  (Unbounce, ~41k pages). SaaS median ~3.8%; B2B services often 1–3% for
  demo/contact conversions.
- Pages readable at 5th–7th grade level convert roughly **2×** college-level copy.
- Cutting form fields from ~11 to ~4 has been associated with up to **160%**
  more conversions; multi-step forms beat one long form.
- Most traffic is mobile; desktop converts slightly higher — structure for
  mobile first anyway.

Use these to anchor audit claims ("your proof section is one anonymous quote;
pages at the 11%+ tier stack named results next to the ask") — never to promise
a specific rate.
