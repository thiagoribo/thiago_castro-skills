---
name: crm-project-review
description: "Pre-delivery review process for CRM projects. Use when the user wants to review, test, audit or validate a CRM application before handing it to a client: \"review my CRM\", \"check the project before delivery\", \"find gaps or bugs in the CRM\", \"full review\". Orchestrates four phases (structure mapping, static analysis, live testing, report) and calls code-gap-detector and e2e-test-generator."
---

# CRM Project Review — Orchestrator

A structured 4-phase workflow to audit, test, and report on a CRM project before it reaches the client. Each phase builds on the previous one. Do not skip phases or reorder them.

---

## Before You Start

1. Confirm the project root path (ask the user if not obvious from context).
2. Check whether a `REVIEW.md` already exists in the project. If not, create one from the template in `assets/REVIEW_TEMPLATE.md` and place it at the project root.
3. Add every finding to `REVIEW.md` as you go — not just at the end.

---

## Phase 1 — Structure Mapping

**Goal:** Understand what was built before touching any logic.

Run this in the terminal:
```bash
find <project_root> -type f | grep -v node_modules | grep -v .git | sort
```

Then read every file listed and build a mental model of:
- Top-level modules and what each does
- Data flow: where data enters, how it's stored, where it exits
- External dependencies (APIs, databases, auth providers)
- Entry points (main files, routes, pages)

Document findings in `REVIEW.md` under `## 1. Project Structure`.

Read `references/phase1-mapping.md` for the full checklist and output format for this phase.

---

## Phase 2 — Static Code Analysis

**Goal:** Find every problem that can be found without running the app.

> ⚠️ This phase uses the **`code-gap-detector`** sub-skill.
> Before proceeding, read `code-gap-detector/SKILL.md` (wherever it's installed) and follow its instructions for this project.

Key things to flag:
- Functions that exist in one file but are never called anywhere
- Calculations involving money, percentages, dates, or IDs — verify the math manually
- API calls with no error handling or empty catch blocks
- Fields that are collected in a form but never saved to the database
- Hardcoded values that should come from config or environment variables
- Imports that reference files that don't exist

Document all findings in `REVIEW.md` under `## 2. Static Code Analysis`.

---

## Phase 3 — Live Testing

**Goal:** Execute the app and test every user-facing flow.

> ⚠️ This phase uses the **`e2e-test-generator`** sub-skill.
> Before proceeding, read `e2e-test-generator/SKILL.md` and follow its instructions to install Playwright (or Jest for unit tests) and generate test scenarios specific to this CRM.

In addition to automated tests, manually verify:
- [ ] App starts without errors
- [ ] Login / auth flow works
- [ ] Create a new contact → confirm it appears in the list
- [ ] Edit a contact → confirm the change persists after reload
- [ ] Delete a contact → confirm it disappears and doesn't break the list
- [ ] Pipeline / funnel stages: move a deal across all stages
- [ ] Dashboard numbers match the actual records in the database
- [ ] Filters and search return correct results
- [ ] Any automation or trigger fires correctly

For each failure: capture the error message, the stack trace if available, the exact step that caused it, and add to `REVIEW.md` under `## 3. Live Tests`.

---

## Phase 4 — Final Report

**Goal:** Produce a clear, actionable summary the developer can work from.

Compile everything found in Phases 1–3 and finalize `REVIEW.md`:

- Classify every finding as one of:
  - 🔴 **Critical** — blocks use (app does not start, data does not save, crash)
  - 🟡 **Important** — wrong behavior (wrong number, broken UI, incomplete flow)
  - 🟢 **Improvement** — breaks nothing, but should be fixed before delivery

- Fill in the `## Executive Summary` section at the top of `REVIEW.md`
- Fill in `## Next Steps` with prioritized action items
- Count totals: X critical, Y important, Z improvements

Read `references/phase4-report.md` for guidance on writing the executive summary and prioritization logic.

---

## Output

At the end of all 4 phases, you will have:
- A fully populated `REVIEW.md` at the project root
- All automated test files committed to the project (do not delete them — the client may want to re-run them)
- A clear verbal summary to give the developer: what's broken, what's missing, what's next

---

## Reference Files

| File | When to Read |
|------|-------------|
| `references/phase1-mapping.md` | During Phase 1 — structure mapping checklist |
| `references/phase4-report.md` | During Phase 4 — report writing and classification logic |
| `assets/REVIEW_TEMPLATE.md` | At the start — copy to project root as `REVIEW.md` |
