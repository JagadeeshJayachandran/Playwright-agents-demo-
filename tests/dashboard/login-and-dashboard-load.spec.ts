// spec: specs/plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { BASE_URL } from './helpers';

test.describe('OrangeHRM Dashboard', () => {
  test('Login & Dashboard Load', async ({ page }) => {
    // 1. Navigate to OrangeHRM demo site
    await page.goto(BASE_URL);

    // 2. Enter username "Admin" in the Username field
    await page.getByPlaceholder('Username').fill('Admin');

    // 3. Enter password "admin123" in the Password field
    await page.getByPlaceholder('Password').fill('admin123');

    // 4. Click the Login button
    await page.getByRole('button', { name: 'Login' }).click();

    // 5. Verify the Dashboard page loads — the heading "Dashboard" is visible
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

    // 6. Verify the URL contains /dashboard
    await expect(page).toHaveURL(/\/dashboard/);
  });
});
