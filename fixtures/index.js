const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { credentials } = require('../config/env');

const test = base.test.extend({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  // Page object for an already-authenticated session.
  authenticatedInventory: async ({ loginPage, inventoryPage, page }, use) => {
    await loginPage.login(credentials.username, credentials.password);
    await base.expect(page).toHaveURL(/inventory\.html/);
    await use(inventoryPage);
  },
});

module.exports = { test, expect: base.expect };
