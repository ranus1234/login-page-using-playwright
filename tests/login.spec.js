const { test, expect } = require('../fixtures');
const { credentials } = require('../config/env');

test.describe('Login', () => {
  // Login tests need a logged-out browser, so drop the shared session.
  test.use({ storageState: { cookies: [], origins: [] } });

  test('logs in successfully', async ({ loginPage, page }) => {
    await loginPage.login(credentials.username, credentials.password);
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('fails to log in with a wrong password', async ({ loginPage }) => {
    await loginPage.login(credentials.username, 'wrong_password');
    await expect(loginPage.error).toContainText('do not match');
  });
});
