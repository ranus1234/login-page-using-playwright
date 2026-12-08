const { test, expect } = require('../fixtures');

const byText = (a, b) => a.localeCompare(b);

test.describe('Sorting products', () => {
  test('sorts by name A to Z', async ({ authenticatedInventory: inventory }) => {
    await inventory.sortBy('Name (A to Z)');
    await expect(inventory.activeSortOption).toHaveText('Name (A to Z)');
    const names = await inventory.productNames();
    expect(names).toEqual([...names].sort(byText));
  });

  test('sorts by name Z to A', async ({ authenticatedInventory: inventory }) => {
    await inventory.sortBy('Name (Z to A)');
    await expect(inventory.activeSortOption).toHaveText('Name (Z to A)');
    const names = await inventory.productNames();
    expect(names).toEqual([...names].sort(byText).reverse());
  });

  test('sorts by price low to high', async ({ authenticatedInventory: inventory }) => {
    await inventory.sortBy('Price (low to high)');
    await expect(inventory.activeSortOption).toHaveText('Price (low to high)');
    const prices = await inventory.productPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sorts by price high to low', async ({ authenticatedInventory: inventory }) => {
    await inventory.sortBy('Price (high to low)');
    await expect(inventory.activeSortOption).toHaveText('Price (high to low)');
    const prices = await inventory.productPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('sorting keeps every product on the page', async ({ authenticatedInventory: inventory }) => {
    const before = [...(await inventory.productNames())].sort(byText);
    await inventory.sortBy('Price (high to low)');
    const after = [...(await inventory.productNames())].sort(byText);
    expect(after).toEqual(before);
  });
});
