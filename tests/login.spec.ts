import { test, expect } from './fixtures';
import { USERS } from './data';

test.describe('Вхід до системи', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('коректні дані відкривають каталог', async ({ page, loginPage }) => {
    await loginPage.loginAs(USERS.standard.username, USERS.standard.password);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(loginPage.productsHeading).toBeVisible();
  });

  test('заблокований користувач бачить повідомлення про помилку', async ({ page, loginPage }) => {
    await loginPage.loginAs(USERS.locked.username, USERS.locked.password);

    await expect(loginPage.error).toBeVisible();
    await expect(loginPage.error).toContainText(/locked out/i);
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('порожні поля не дають увійти', async ({ page, loginPage }) => {
    await loginPage.loginAs('', '');

    await expect(loginPage.error).toContainText(/Username is required/i);
    await expect(page).not.toHaveURL(/inventory/);
  });
});
