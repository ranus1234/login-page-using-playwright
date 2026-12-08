const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

const test = base.test.extend({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  // Already logged in: the session comes from storageState (see tests/auth.setup.js).
  authenticatedInventory: async ({ page, inventoryPage }, use) => {
    await page.goto('/inventory.html');
    await base.expect(page).toHaveURL(/inventory\.html/);
    await use(inventoryPage);
  },
});

module.exports = { test, expect: base.expect };
