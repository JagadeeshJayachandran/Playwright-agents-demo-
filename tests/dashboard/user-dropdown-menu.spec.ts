// spec: specs/plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { login } from './helpers';

test.describe('OrangeHRM Dashboard', () => {
  test('User Dropdown Menu', async ({ page }) => {
    // 1. Login as prerequisite
    await login(page);

    // 2. Click the user dropdown in the top-right corner
    await page.locator('.oxd-userdropdown-tab').click();

    // 3. Verify dropdown menu appears with "About" and "Logout" options
    await expect(page.getByRole('menuitem', { name: 'About' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'Logout' })).toBeVisible();

    // 4. Click "About"
    await page.getByRole('menuitem', { name: 'About' }).click();

    // 5. Verify an "About" modal/dialog appears with version information
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.getByRole('dialog').getByText('OrangeHRM OS')).toBeVisible();

    // 6. Close the About modal
    await page.getByRole('dialog').locator('button.oxd-dialog-close-button, button.oxd-dialog-close-button-default').click();
    await expect(page.getByRole('dialog')).toBeHidden();

    // 7. Click the user dropdown again
    await page.locator('.oxd-userdropdown-tab').click();

    // 8. Click "Logout"
    await page.getByRole('menuitem', { name: 'Logout' }).click();

    // 9. Verify the user is redirected to the Login page
    await expect(page).toHaveURL(/\/auth\/login/);
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  });
});
