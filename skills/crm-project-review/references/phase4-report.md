# Phase 4 — Final Report Reference

## Classification Logic

When classifying a finding, ask these questions in order:

1. **Does this prevent the app from working at all?**
   → 🔴 Critical (broken start, crash on load, data not saving, auth completely broken)

2. **Does this cause wrong behavior the client will notice immediately?**
   → 🟡 Important (wrong numbers on dashboard, form that submits but doesn't save, filter that returns wrong results, a CRM stage that can't be changed)

3. **Is this something a careful user might notice eventually, or a developer would want fixed before a real client sees it?**
   → 🟢 Improvement (console errors that don't break anything, missing validation, hardcoded text that should be dynamic, loading states that flicker)

---

## Executive Summary Template

The executive summary should be 5–8 sentences max. Structure:

1. **What was reviewed** — one sentence: "A full review of the [name] CRM project was completed, covering structure mapping, static code analysis and live testing of all main features."
2. **Overall status** — one sentence with a clear verdict:
   - "The project is **ready for delivery** with minor adjustments." (0 critical, few important)
   - "The project **needs fixes** before client delivery." (1+ critical or 3+ important)
   - "The project is **not ready** for delivery. Some problems block basic use." (multiple critical)
3. **Top 3 findings** — three bullet points, one line each
4. **Recommended next action** — one sentence: what to fix first and why

---

## Prioritization Rules

When writing `## Next Steps`:

1. All 🔴 Critical first, sorted by: "what breaks the most user flows?"
2. All 🟡 Important, sorted by: "what will the client notice first?"
3. 🟢 Improvements only if time permits before delivery

For each item in Next Steps:
```
- [ ] [Action verb] [what] — File: `[path]`, Line: [N] — Priority: 🔴/🟡/🟢
```

---

## Tone Guidelines

The report will be read by:
- The developer who built the project (needs specifics: file, line, exact error)
- Possibly the client or a project manager (needs the executive summary to be clear without jargon)

Write findings as factual observations, not criticism. "The function `calculateTotal()` returns NaN when the discount field is empty" is better than "there is a bug in the calculations".

---

## Totals Block

Always end the report with:
```
---
**Total findings:** X
🔴 Critical: X | 🟡 Important: X | 🟢 Improvements: X
**Final status:** [Ready / Needs fixes / Not ready]
```
