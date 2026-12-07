const { test: setup, expect } = require('@playwright/test');
const path = require('path');
const { LoginPage } = require('../pages/LoginPage');
const { credentials } = require('../config/env');

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

// Logs in once and saves the session; other projects reuse it via storageState.
setup('authenticate', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(credentials.username, credentials.password);
  await expect(page).toHaveURL(/inventory\.html/);
  await page.context().storageState({ path: authFile });
});
