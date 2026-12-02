import { test, expect } from './fixtures';
import type { SortOption } from './pages/inventory.page';

test.describe('Каталог товарів', () => {
  test('каталог містить шість товарів', async ({ inventoryPage }) => {
    await expect(inventoryPage.cards).toHaveCount(6);
  });

  const sortingCases: { option: SortOption; expectedNames: string[] }[] = [
    {
      option: 'az',
      expectedNames: [
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
        'Sauce Labs Bolt T-Shirt',
        'Sauce Labs Fleece Jacket',
        'Sauce Labs Onesie',
        'Test.allTheThings() T-Shirt (Red)',
      ],
    },
    {
      option: 'za',
      expectedNames: [
        'Test.allTheThings() T-Shirt (Red)',
        'Sauce Labs Onesie',
        'Sauce Labs Fleece Jacket',
        'Sauce Labs Bolt T-Shirt',
        'Sauce Labs Bike Light',
        'Sauce Labs Backpack',
      ],
    },
    {
      option: 'lohi',
      expectedNames: [
        'Sauce Labs Onesie',
        'Sauce Labs Bike Light',
        'Sauce Labs Bolt T-Shirt',
        'Test.allTheThings() T-Shirt (Red)',
        'Sauce Labs Backpack',
        'Sauce Labs Fleece Jacket',
      ],
    },
    {
      option: 'hilo',
      expectedNames: [
        'Sauce Labs Fleece Jacket',
        'Sauce Labs Backpack',
        'Sauce Labs Bolt T-Shirt',
        'Test.allTheThings() T-Shirt (Red)',
        'Sauce Labs Bike Light',
        'Sauce Labs Onesie',
      ],
    },
  ];

  for (const { option, expectedNames } of sortingCases) {
    test(`сортування каталогу: ${option}`, async ({ inventoryPage }) => {
      await inventoryPage.sortBy(option);
      await expect.poll(() => inventoryPage.productNames()).toEqual(expectedNames);
    });
  }

  test('додавання товару оновлює лічильник кошика', async ({ inventoryPage }) => {
    await inventoryPage.product('Sauce Labs Backpack').addToCart();
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  });

  test('видалення товару очищає лічильник', async ({ inventoryPage }) => {
    const bikeLight = inventoryPage.product('Sauce Labs Bike Light');
    await bikeLight.addToCart();
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
    await bikeLight.remove();
    await expect(inventoryPage.header.cartBadge).toHaveCount(0);
  });
});
