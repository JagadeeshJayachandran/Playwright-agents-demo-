// spec: specs/plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { login } from './helpers';

test.describe('OrangeHRM Dashboard', () => {
  test('Sidebar Navigation from Dashboard', async ({ page }) => {
    // 1. Login as prerequisite
    await login(page);

    // 2. Verify the left sidebar is visible with menu items
    await expect(page.getByRole('navigation', { name: 'Sidepanel' })).toBeVisible();

    // 3. Click "PIM" in the sidebar
    await page.getByRole('link', { name: 'PIM' }).click();

    // 4. Verify the URL contains /pim
    await expect(page).toHaveURL(/\/pim/);

    // 5. Click "Dashboard" in the sidebar to return
    await page.getByRole('link', { name: 'Dashboard' }).click();

    // 6. Verify the URL contains /dashboard
    await expect(page).toHaveURL(/\/dashboard/);

    // 7. Click "Leave" in the sidebar
    await page.getByRole('link', { name: 'Leave' }).click();

    // 8. Verify the URL contains /leave
    await expect(page).toHaveURL(/\/leave/);
  });
});
