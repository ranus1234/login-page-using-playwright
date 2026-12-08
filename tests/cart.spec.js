const { test, expect } = require('../fixtures');
const { product } = require('../config/env');

test.describe('Cart', () => {
  test('adding a product updates the cart badge and swaps the button', async ({
    authenticatedInventory: inventory,
  }) => {
    await expect(inventory.cartBadge).toHaveCount(0);

    await inventory.addToCart(product);

    await expect(inventory.cartBadge).toBeVisible();
    await expect(inventory.cartBadge).toHaveText('1');
    await expect(inventory.removeButton(product)).toBeVisible();
  });

  test('removing a product clears the cart badge', async ({
    authenticatedInventory: inventory,
  }) => {
    await inventory.addToCart(product);
    await expect(inventory.cartBadge).toHaveText('1');

    await inventory.removeFromCart(product);

    await expect(inventory.cartBadge).toHaveCount(0);
    await expect(inventory.addToCartButton(product)).toBeVisible();
  });
});
