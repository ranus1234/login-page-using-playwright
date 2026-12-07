const { test, expect } = require('../fixtures');

test.describe('Cart', () => {
  test('adding the backpack updates the cart badge and swaps the button', async ({
    authenticatedInventory: inventory,
  }) => {
    await expect(inventory.cartBadge).toHaveCount(0);

    await inventory.addBackpackButton.click();

    await expect(inventory.cartBadge).toBeVisible();
    await expect(inventory.cartBadge).toHaveText('1');
    await expect(inventory.removeBackpackButton).toBeVisible();
  });
});
