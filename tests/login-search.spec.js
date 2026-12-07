const { test, expect } = require('../fixtures');
const { credentials, searchTitle, missingTitle } = require('../config/env');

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

test.describe('Search by title', () => {
  test(`finds "${searchTitle}"`, async ({ authenticatedInventory: inventory }) => {
    const matches = inventory.searchByTitle(searchTitle);
    await expect(matches.first()).toBeVisible();
    await expect(matches.locator('.inventory_item_name').first()).toContainText(searchTitle);
  });

  test('shows no results for a title that does not exist', async ({
    authenticatedInventory: inventory,
  }) => {
    await expect(inventory.searchByTitle(missingTitle)).toHaveCount(0);
  });
});
