// spec: specs/plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { login } from './helpers';

test.describe('OrangeHRM Dashboard', () => {
  test('Dashboard Widget Visibility', async ({ page }) => {
    // 1. Login as prerequisite
    await login(page);

    // 2. Verify the "Time at Work" widget is visible
    await expect(page.getByText('Time at Work')).toBeVisible();

    // 3. Verify the "My Actions" widget is visible
    await expect(page.getByText('My Actions')).toBeVisible();

    // 4. Verify the "Quick Launch" widget is visible
    await expect(page.getByText('Quick Launch')).toBeVisible();

    // 5. Verify the "Buzz Latest Posts" widget is visible
    await expect(page.getByText('Buzz Latest Posts')).toBeVisible();

    // 6. Verify the "Employees on Leave Today" widget is visible
    await expect(page.getByText('Employees on Leave Today')).toBeVisible();
  });
});
