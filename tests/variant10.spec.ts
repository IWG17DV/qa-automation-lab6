import { mkdir } from 'node:fs/promises';
import { test, expect } from '@playwright/test';
import { USERS } from './data';

test.describe('Варіант 10 — повернення з кошика до каталогу', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill(USERS.standard.username);
    await page.getByPlaceholder('Password').fill(USERS.standard.password);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('Continue Shopping повертає до каталогу зі збереженим товаром', async ({ page }, testInfo) => {
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('shopping-cart-link').click();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.getByTestId('inventory-item')).toContainText('Sauce Labs Backpack');

    await page.getByRole('button', { name: 'Continue Shopping' }).click();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    await expect(page.getByTestId('remove-sauce-labs-backpack')).toBeVisible();
    await mkdir('artifacts/screenshots', { recursive: true });
    await page.screenshot({
      path: `artifacts/screenshots/${testInfo.project.name}-variant10-one-item.png`,
      fullPage: true,
    });
  });

  test('Continue Shopping зберігає кілька товарів у кошику', async ({ page }, testInfo) => {
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
    await page.getByTestId('shopping-cart-link').click();
    await expect(page.getByTestId('inventory-item')).toHaveCount(2);

    await page.getByRole('button', { name: 'Continue Shopping' }).click();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
    await expect(page.getByTestId('remove-sauce-labs-backpack')).toBeVisible();
    await expect(page.getByTestId('remove-sauce-labs-bike-light')).toBeVisible();
    await mkdir('artifacts/screenshots', { recursive: true });
    await page.screenshot({
      path: `artifacts/screenshots/${testInfo.project.name}-variant10-two-items.png`,
      fullPage: true,
    });
  });
});
