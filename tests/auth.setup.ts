import { mkdir } from 'node:fs/promises';
import { expect, test as setup } from '@playwright/test';
import { USERS } from './data';
import { LoginPage } from './pages/login.page';

const authFile = '.auth/standard.json';

setup('sign in standard user and save auth state', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.loginAs(USERS.standard.username, USERS.standard.password);
  await expect(page).toHaveURL(/inventory\.html/);
  await mkdir('.auth', { recursive: true });
  await page.context().storageState({ path: authFile });
});
