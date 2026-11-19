import { test, expect } from '@playwright/test';
import { USERS } from '../tests/data';

test('діагностика: навмисне хибна кількість товарів', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(USERS.standard.username);
  await page.getByPlaceholder('Password').fill(USERS.standard.password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory\.html/);

  await expect(page.getByTestId('inventory-item')).toHaveCount(7);
});
