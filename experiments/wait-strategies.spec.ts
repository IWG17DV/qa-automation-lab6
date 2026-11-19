import { test, expect } from '@playwright/test';
import { USERS } from '../tests/data';

test('явна пауза 1000 мс і звичайне твердження @wait-1000', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(USERS.slow.username);
  await page.getByPlaceholder('Password').fill(USERS.slow.password);
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForTimeout(1_000);

  const bodyText = await page.locator('body').textContent();
  expect(bodyText).toContain('Products');
});

test('очікувальне твердження після входу @wait-assertion', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(USERS.slow.username);
  await page.getByPlaceholder('Password').fill(USERS.slow.password);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory/);
});

test('явна пауза 5000 мс і звичайне твердження @wait-5000', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(USERS.slow.username);
  await page.getByPlaceholder('Password').fill(USERS.slow.password);
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForTimeout(5_000);

  const bodyText = await page.locator('body').textContent();
  expect(bodyText).toContain('Products');
});
