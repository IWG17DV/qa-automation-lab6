import { test, expect } from '@playwright/test';
import { USERS } from './data';

test.describe('Каталог товарів', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill(USERS.standard.username);
    await page.getByPlaceholder('Password').fill(USERS.standard.password);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('каталог містить шість товарів', async ({ page }) => {
    await expect(page.getByTestId('inventory-item')).toHaveCount(6);
  });

  test('сортування за зростанням ціни впорядковує список', async ({ page }) => {
    await page.getByTestId('product-sort-container').selectOption('lohi');

    await expect.poll(async () => {
      const texts = await page.getByTestId('inventory-item-price').allTextContents();
      return texts.map((text) => Number(text.replace('$', '')));
    }).toEqual([7.99, 9.99, 15.99, 15.99, 29.99, 49.99]);
  });

  test('додавання товару оновлює лічильник кошика', async ({ page }) => {
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();

    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  });

  test('видалення товару очищає лічильник', async ({ page }) => {
    await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    await page.getByTestId('remove-sauce-labs-bike-light').click();

    await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
  });
});
