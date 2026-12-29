# Playwright Test Templates for CRM Projects

Copy each template and adapt: replace `[ROUTE]`, `[FIELD]`, etc. with the actual values from the project.

---

## Template 1 — Authentication

```typescript
// tests/auth.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('login with valid credentials', async ({ page }) => {
    await page.goto('/login'); // adjust route
    await page.fill('[name="email"]', process.env.TEST_USER_EMAIL!);
    await page.fill('[name="password"]', process.env.TEST_USER_PASSWORD!);
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/dashboard|home|contacts/); // adjust expected post-login route
  });

  test('rejects invalid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('[name="email"]', 'wrong@example.com');
    await page.fill('[name="password"]', 'wrongpassword');
    await page.click('button[type="submit"]');
    await expect(page.locator('[role="alert"], .error, .toast')).toBeVisible();
    await expect(page).toHaveURL('/login'); // should stay on login
  });

  test('redirects unauthenticated user from protected route', async ({ page }) => {
    await page.goto('/contacts'); // adjust to a protected route
    await expect(page).toHaveURL(/login|signin/);
  });
});
```

---

## Template 2 — Contact CRUD

```typescript
// tests/contacts.spec.ts
import { test, expect } from '@playwright/test';

// Login before each test
test.beforeEach(async ({ page }) => {
  await page.goto('/login');
  await page.fill('[name="email"]', process.env.TEST_USER_EMAIL!);
  await page.fill('[name="password"]', process.env.TEST_USER_PASSWORD!);
  await page.click('button[type="submit"]');
  await page.waitForURL(/dashboard|contacts/);
});

test.describe('Contact Management', () => {
  const testContactName = `Test Contact ${Date.now()}`;

  test('create a new contact', async ({ page }) => {
    await page.goto('/contacts'); // adjust route
    await page.click('button:has-text("Add"), button:has-text("Create")');
    await page.fill('[name="name"], [placeholder*="name"]', testContactName);
    await page.fill('[name="email"]', 'testcontact@example.com');
    // fill other required fields
    await page.click('button[type="submit"], button:has-text("Save")');
    await expect(page.getByText(testContactName)).toBeVisible({ timeout: 5000 });
  });

  test('contact persists after page reload', async ({ page }) => {
    await page.goto('/contacts');
    await page.reload();
    await expect(page.getByText(testContactName)).toBeVisible({ timeout: 5000 });
  });

  test('edit a contact', async ({ page }) => {
    await page.goto('/contacts');
    await page.getByText(testContactName).click();
    await page.click('button:has-text("Edit")');
    await page.fill('[name="name"]', testContactName + ' EDITED');
    await page.click('button[type="submit"], button:has-text("Save")');
    await expect(page.getByText(testContactName + ' EDITED')).toBeVisible();
  });

  test('delete a contact', async ({ page }) => {
    await page.goto('/contacts');
    // Open contact and delete
    await page.getByText(testContactName).click();
    await page.click('button:has-text("Delete")');
    // Confirm dialog if present
    await page.click('button:has-text("Confirm"), button:has-text("Yes")').catch(() => {});
    await expect(page.getByText(testContactName)).not.toBeVisible({ timeout: 5000 });
  });
});
```

---

## Template 3 — Pipeline / Deal Management

```typescript
// tests/pipeline.spec.ts
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  // login
  await page.goto('/login');
  await page.fill('[name="email"]', process.env.TEST_USER_EMAIL!);
  await page.fill('[name="password"]', process.env.TEST_USER_PASSWORD!);
  await page.click('button[type="submit"]');
  await page.waitForURL(/dashboard|pipeline/);
});

test.describe('Pipeline', () => {
  test('all stages are visible', async ({ page }) => {
    await page.goto('/pipeline'); // adjust route
    // Verify each expected stage exists — adjust stage names
    const stages = ['Prospecting', 'Qualified', 'Proposal', 'Won']; // adjust
    for (const stage of stages) {
      await expect(page.getByText(stage)).toBeVisible();
    }
  });

  test('create a new deal', async ({ page }) => {
    await page.goto('/pipeline');
    await page.click('button:has-text("Add Deal"), button:has-text("+")');
    await page.fill('[name="title"], [name="name"]', 'Test Deal');
    await page.fill('[name="value"], [name="amount"]', '5000');
    await page.click('button[type="submit"]');
    await expect(page.getByText('Test Deal')).toBeVisible();
  });
});
```

---

## Template 4 — Dashboard Number Validation

```typescript
// tests/dashboard.spec.ts
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/login');
  await page.fill('[name="email"]', process.env.TEST_USER_EMAIL!);
  await page.fill('[name="password"]', process.env.TEST_USER_PASSWORD!);
  await page.click('button[type="submit"]');
  await page.waitForURL(/dashboard/);
});

test.describe('Dashboard', () => {
  test('dashboard loads without errors', async ({ page }) => {
    await page.goto('/dashboard');
    // Check no error messages visible
    await expect(page.locator('.error, [role="alert"]')).toHaveCount(0);
    // Check key metric cards are present
    await expect(page.locator('[data-testid="metric-card"], .metric, .stat')).not.toHaveCount(0);
  });

  test('numbers are not NaN or undefined', async ({ page }) => {
    await page.goto('/dashboard');
    // Get all text content that looks like numbers
    const metrics = await page.locator('[data-testid="metric-value"], .metric-value, .stat-number').allTextContents();
    for (const metric of metrics) {
      expect(metric).not.toContain('NaN');
      expect(metric).not.toContain('undefined');
      expect(metric).not.toContain('null');
      expect(metric.trim()).not.toBe('');
    }
  });
});
```

---

## Tips for Adapting Templates

1. **Finding the right selectors:** If `[name="email"]` doesn't work, try:
   - `page.locator('input').first()`
   - `page.getByPlaceholder('Email')`
   - `page.getByLabel('Email')`
   - Open DevTools and copy the selector from the element

2. **Handling loading states:** Add `await page.waitForLoadState('networkidle')` after navigation if tests are flaky.

3. **Dynamic test data:** Always use `Date.now()` in test data names to avoid collisions between test runs.

4. **Cleanup:** For a proper test suite, add a `test.afterAll` that deletes test records via API or direct DB call. For a review, this isn't required — just note which test records were created.
