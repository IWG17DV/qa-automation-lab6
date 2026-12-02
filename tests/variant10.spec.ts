import { test, expect } from './fixtures';

test.describe('Варіант 10 — повернення з кошика до каталогу', () => {
  test('Continue Shopping повертає до каталогу зі збереженим товаром', async ({
    page,
    inventoryPage,
    cartPage,
  }, testInfo) => {
    await inventoryPage.product('Sauce Labs Backpack').addToCart();
    await inventoryPage.header.openCart();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(cartPage.item('Sauce Labs Backpack')).toBeVisible();
    await cartPage.continueShopping();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
    await expect(inventoryPage.product('Sauce Labs Backpack').removeButton).toBeVisible();
    await page.screenshot({
      path: testInfo.outputPath(`${testInfo.project.name}-variant10-one-item.png`),
      fullPage: true,
    });
  });

  test('Continue Shopping зберігає кілька товарів у кошику', async ({
    page,
    inventoryPage,
    cartPage,
  }, testInfo) => {
    await inventoryPage.product('Sauce Labs Backpack').addToCart();
    await inventoryPage.product('Sauce Labs Bike Light').addToCart();
    await inventoryPage.header.openCart();
    await expect(cartPage.items).toHaveCount(2);
    await cartPage.continueShopping();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.header.cartBadge).toHaveText('2');
    await expect(inventoryPage.product('Sauce Labs Backpack').removeButton).toBeVisible();
    await expect(inventoryPage.product('Sauce Labs Bike Light').removeButton).toBeVisible();
    await page.screenshot({
      path: testInfo.outputPath(`${testInfo.project.name}-variant10-two-items.png`),
      fullPage: true,
    });
  });
});
