---
name: code-gap-detector
description: "Static code analysis for finding bugs, gaps and broken logic in an application without running it. Use when the user asks to analyze code, find bugs, review code, check for anything broken, verify logic or calculations, check imports, audit code or run a static analysis, or when called by crm-project-review in Phase 2. Works on any language: JavaScript/TypeScript, Python, Ruby, PHP and others."
---

# Code Gap Detector

Static analysis — finding every problem that can be detected without running the app. No assumptions: read every file, trace every reference, verify every calculation.

---

## How to Run This Analysis

Execute the following checks in order. For each finding, record: file path, line number, severity (🔴/🟡/🟢), and a one-line description. If called from `crm-project-review`, write findings to `REVIEW.md` section 2. Otherwise, output a structured report at the end.

---

## Check 1 — Broken Imports and Dead References

### JavaScript / TypeScript
```bash
# Find all import statements
grep -rn "^import\|^const.*require(" <root> --include="*.js" --include="*.ts" --include="*.jsx" --include="*.tsx" | grep -v node_modules

# For each import, verify the target file actually exists
# Flag: import paths that resolve to a file that doesn't exist
```

For each import found:
1. Resolve the path relative to the importing file
2. Check if that file exists in the project
3. If not → 🔴 Critical: broken import

### Python
```bash
grep -rn "^from\|^import" <root> --include="*.py" | grep -v "#"
```
Same logic: resolve each import to a file and verify existence.

---

## Check 2 — Functions Defined but Never Called

These are "dead code" — often signs of incomplete features or forgotten logic.

```bash
# Extract all function names defined in the project
grep -rn "function \|const .* = (" <root> --include="*.js" --include="*.ts" | grep -v node_modules

# For each function name, search if it's called anywhere
# Flag: functions defined but referenced 0 times outside their own file
```

Classify as 🟢 Improvement unless the function name suggests it's critical to a workflow (e.g., `saveContact`, `calculateCommission`, `sendEmail`), in which case 🟡 Important.

---

## Check 3 — Calculations Involving Money, Percentages, or Counts

These are the highest-risk bugs for CRM projects. A wrong total or wrong conversion rate will be noticed by clients immediately.

For every arithmetic expression in the code:
1. Read the surrounding context to understand what it calculates
2. Trace the input variables — are they always numbers? Could they be strings or undefined?
3. Verify the formula makes business sense

Common CRM calculation bugs:
- `total = price * quantity` where `price` is a string from a form input → result is NaN or string concatenation
- `conversionRate = converted / total` where `total` could be 0 → division by zero
- `discount = price - (price * discountPercent)` where discountPercent is 0–100 instead of 0–1
- Date arithmetic that doesn't account for timezones

Flag any calculation where the input type is not guaranteed to be a number → 🟡 Important.
Flag any division that doesn't check for zero denominator → 🟡 Important.

---

## Check 4 — Form Fields Not Saved to Database

A very common CRM bug: the UI collects data but it never reaches the database.

For every form in the project:
1. List all input fields (name, email, phone, stage, notes, etc.)
2. Find the submit handler
3. Trace the payload from the submit handler to the API call or database write
4. Check that every input field is included in the payload

```bash
# Find all form fields
grep -rn "name=\"\|id=\"\|<input\|<select\|<textarea" <root> --include="*.jsx" --include="*.tsx" --include="*.html" --include="*.vue" | grep -v node_modules
```

For each field found: confirm it appears in the submission payload. If not → 🔴 Critical.

---

## Check 5 — API Calls Without Error Handling

```bash
grep -rn "fetch(\|axios\|\.get(\|\.post(\|\.put(\|\.delete(" <root> --include="*.js" --include="*.ts" | grep -v node_modules
```

For each API call found:
- Is there a `.catch()` or `try/catch` around it? If not → 🟡 Important
- Is the error surfaced to the user in a readable way? If not → 🟢 Improvement
- Is the loading state handled? (button disabled while request is in flight?) If not → 🟢 Improvement

---

## Check 6 — Hardcoded Values That Should Be Dynamic

```bash
# Strings that look like config values
grep -rn "localhost\|127.0.0.1\|http://\|password\|secret\|api_key\|API_KEY" <root> --include="*.js" --include="*.ts" --include="*.py" | grep -v node_modules | grep -v ".env"
```

Flag any hardcoded URL, credential, magic number, or config value that's not in an environment variable → 🟡 Important if it would break in production, 🟢 Improvement otherwise.

---

## Check 7 — TODOs and Incomplete Code

```bash
grep -rn "TODO\|FIXME\|HACK\|XXX\|console\.log\|debugger\|pdb\.set_trace" <root> | grep -v node_modules
```

- `TODO` / `FIXME` → 🟡 Important (incomplete feature)
- `console.log` / `debugger` → 🟢 Improvement (clean up before delivery)
- `HACK` / `XXX` → 🟡 Important (intentional workaround that may break)

---

## Check 8 — TypeScript / Type Safety (if applicable)

```bash
npx tsc --noEmit 2>&1 | head -50
```

If TypeScript errors exist → 🔴 Critical for errors that affect data flow, 🟡 Important for type mismatches in UI components.

---

## Output Format

If running standalone (not called from crm-project-review):

```markdown
# Code Gap Detector — Results

**Project:** [path]
**Date:** [date]
**Files analyzed:** X

## 🔴 Critical
| File | Line | Issue |
|------|------|-------|
|      |      |       |

## 🟡 Important
| File | Line | Issue |
|------|------|-------|
|      |      |       |

## 🟢 Improvements
| File | Line | Issue |
|------|------|-------|
|      |      |       |

**Total:** X findings (X critical, X important, X improvements)
```

If called from `crm-project-review`, write findings directly to the `## 2. Static Code Analysis` section of `REVIEW.md` and return control to the orchestrator.

---

## Reference Files

| File | When to Read |
|------|-------------|
| `references/language-patterns.md` | For language-specific grep patterns and edge cases |
