/** Maps the sort dropdown's visible label to its option value. */
const SORT_OPTIONS = {
  'Name (A to Z)': 'az',
  'Name (Z to A)': 'za',
  'Price (low to high)': 'lohi',
  'Price (high to low)': 'hilo',
};

/** "Sauce Labs Backpack" -> "sauce-labs-backpack" (used in data-test ids). */
const slugify = (name) => name.trim().toLowerCase().replace(/\s+/g, '-');

class InventoryPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.items = page.getByTestId('inventory-item');
    this.names = page.getByTestId('inventory-item-name');
    this.prices = page.getByTestId('inventory-item-price');
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.activeSortOption = page.getByTestId('active-option');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  addToCartButton(productName) {
    return this.page.getByTestId(`add-to-cart-${slugify(productName)}`);
  }

  removeButton(productName) {
    return this.page.getByTestId(`remove-${slugify(productName)}`);
  }

  async addToCart(productName) {
    await this.addToCartButton(productName).click();
  }

  async removeFromCart(productName) {
    await this.removeButton(productName).click();
  }

  /** @param {keyof typeof SORT_OPTIONS} option */
  async sortBy(option) {
    await this.sortDropdown.selectOption(SORT_OPTIONS[option]);
  }

  async productNames() {
    return this.names.allTextContents();
  }

  /** Prices as numbers, e.g. "$29.99" -> 29.99 */
  async productPrices() {
    const texts = await this.prices.allTextContents();
    return texts.map((t) => Number(t.replace('$', '')));
  }
}

module.exports = { InventoryPage, SORT_OPTIONS };
