import { test, expect } from './fixtures';
import { makeCustomer } from './data/factories';

test('замовлення оформлюється з тестовими даними покупця', async ({
  inventoryPage,
  cartPage,
  checkoutPage,
}) => {
  await inventoryPage.product('Sauce Labs Bike Light').addToCart();
  await inventoryPage.header.openCart();
  await cartPage.checkout();
  await checkoutPage.fillCustomer(makeCustomer());
  await checkoutPage.finish();

  await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
});
