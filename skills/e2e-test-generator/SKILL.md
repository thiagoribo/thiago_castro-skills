---
name: e2e-test-generator
description: "Generates and runs end-to-end and unit tests for web applications. Use when the user asks to create, generate or run tests, test the app, test flows, CRUD or login, or mentions Playwright, Cypress, Jest or e2e tests, or when called by crm-project-review in Phase 3. Installs Playwright, Vitest or Jest as appropriate, writes tests for the project's real routes and components, runs them and reports failures."
---

# E2E Test Generator

Generates and runs automated tests for web apps — specifically tuned for CRM workflows. When called from `crm-project-review`, this skill covers Phase 3 of the review. It can also run standalone.

---

## Step 1 — Choose the Right Test Tool

| Scenario | Tool | Why |
|----------|------|-----|
| Full browser flows (login → create → edit → delete) | **Playwright** | Runs a real browser, catches UI bugs |
| React/Vue component logic and calculations | **Vitest / Jest** | Faster, no browser needed |
| API endpoint validation | **Jest + Supertest** | Tests the backend directly |
| Already has a test framework set up | Whatever's there | Don't replace working infrastructure |

Check first:
```bash
cat package.json | grep -E "jest|playwright|cypress|vitest"
```
If something is already installed, use it. If nothing is installed, default to **Playwright** for CRM projects — browser-level testing is more valuable than unit tests here.

---

## Step 2 — Install (if needed)

### Playwright
```bash
npm init playwright@latest
# Choose: TypeScript, tests/ folder, GitHub Actions: No, browsers: Chromium only (faster)
```

### Vitest (for React/Vite projects)
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

### Jest (for Node/API)
```bash
npm install -D jest @types/jest ts-jest supertest @types/supertest
```

---

## Step 3 — Generate Test Files

Before writing tests, read the project to understand:
1. What auth system is used (credentials, OAuth, magic link)?
2. What are the main entities? (Contacts, Deals, Companies, Activities?)
3. What's the URL structure of the app?

Then generate test files in `tests/` or `__tests__/`:

Read `references/test-templates.md` for ready-to-use Playwright test templates for:
- Authentication flow
- Contact CRUD
- Pipeline/deal management
- Dashboard number validation

Adapt the templates to the actual routes and field names found in Phase 1.

---

## Step 4 — Configure for the Project

### Playwright config (`playwright.config.ts`)
```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  use: {
    baseURL: process.env.TEST_BASE_URL || 'http://localhost:3000',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  reporter: [['html', { open: 'never' }], ['list']],
});
```

### Environment for tests
Create `tests/.env.test` (or add to existing `.env.test`):
```
TEST_USER_EMAIL=test@example.com
TEST_USER_PASSWORD=testpassword123
TEST_BASE_URL=http://localhost:3000
```

Make sure a test user exists in the database before running. If seed scripts exist, run them. If not, create a test user manually and document it.

---

## Step 5 — Run the Tests

```bash
# Start the app in one terminal first
npm run dev &

# Wait for it to be ready
sleep 5

# Run Playwright tests
npx playwright test --reporter=list

# Or run Jest
npm test -- --verbose
```

Capture the full output.

---

## Step 6 — Interpret Results

For each **failing test**:
1. Read the error message
2. Take or request a screenshot if available (`test-results/` folder)
3. Determine if the failure is:
   - A real app bug → add to REVIEW.md as a finding with severity
   - A test configuration issue (wrong URL, test user doesn't exist) → fix the test and re-run
   - A flaky test (passes sometimes) → note it, run 3 times to confirm

For **passing tests**: record the count and note they passed.

---

## Step 7 — Report

If called from `crm-project-review`, write to `REVIEW.md` section 3.6:
- Test run command used
- Total tests: X passed, Y failed, Z skipped
- For each failure: test name, error message, screenshot path if available, corresponding finding in section 4

If running standalone, output:
```
## Test Results — [project name] — [date]

**Tool:** Playwright / Jest
**Total:** X tests
**Passed:** X ✅
**Failed:** X ❌
**Skipped:** X ⏭️

### Failures
[list each failure with details]

### Recommendation
[next steps based on results]
```

---

## Reference Files

| File | When to Read |
|------|-------------|
| `references/test-templates.md` | Step 3 — copy and adapt these templates for the project |
