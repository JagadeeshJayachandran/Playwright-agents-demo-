// spec: specs/plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { BASE_URL } from './helpers';

test.describe('OrangeHRM Dashboard', () => {
  test('Negative — Invalid Login Credentials', async ({ page }) => {
    // 1. Navigate to OrangeHRM demo site
    await page.goto(BASE_URL);

    // 2. Enter username "InvalidUser" in the Username field
    await page.getByPlaceholder('Username').fill('InvalidUser');

    // 3. Enter password "wrongPassword" in the Password field
    await page.getByPlaceholder('Password').fill('wrongPassword');

    // 4. Click the Login button
    await page.getByRole('button', { name: 'Login' }).click();

    // 5. Verify an error message "Invalid credentials" is displayed
    await expect(page.getByText('Invalid credentials')).toBeVisible();

    // 6. Verify the URL does NOT change to /dashboard
    await expect(page).not.toHaveURL(/\/dashboard/);
  });
});
