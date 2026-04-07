// spec: specs/plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { login } from './helpers';

test.describe('OrangeHRM Dashboard', () => {
  test('Quick Launch Shortcuts Navigation', async ({ page }) => {
    // 1. Login as prerequisite
    await login(page);

    // 2. In the "Quick Launch" widget, click the "Assign Leave" shortcut
    await page.getByRole('button', { name: 'Assign Leave' }).click();

    // 3. Verify the URL navigates to the Assign Leave page
    await expect(page).toHaveURL(/\/leave\/assignLeave/);

    // 4. Navigate back to the Dashboard
    await page.goBack();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

    // 5. In the "Quick Launch" widget, click the "Leave List" shortcut
    await page.getByRole('button', { name: 'Leave List' }).click();

    // 6. Verify the URL navigates to the Leave List page
    await expect(page).toHaveURL(/\/leave\/viewLeaveList/);

    // 7. Navigate back to the Dashboard
    await page.goBack();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

    // 8. In the "Quick Launch" widget, click the "Timesheets" shortcut
    await page.getByRole('button', { name: 'Timesheets' }).click();

    // 9. Verify the URL navigates to a Timesheets page
    await expect(page).toHaveURL(/\/time\/viewEmployeeTimesheet/);
  });
});
