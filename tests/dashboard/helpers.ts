import { type Page } from '@playwright/test';

const BASE_URL = 'https://opensource-demo.orangehrmlive.com';
const USERNAME = 'Admin';
const PASSWORD = 'admin123';

export async function login(page: Page) {
  await page.goto(BASE_URL);
  await page.getByPlaceholder('Username').fill(USERNAME);
  await page.getByPlaceholder('Password').fill(PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForURL('**/dashboard/**');
}

export { BASE_URL, USERNAME, PASSWORD };
