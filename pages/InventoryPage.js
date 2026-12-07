const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

class InventoryPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.items = page.locator('.inventory_item');
    this.titles = page.locator('.inventory_item_name');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.addBackpackButton = page.locator('#add-to-cart-sauce-labs-backpack');
    this.removeBackpackButton = page.locator('#remove-sauce-labs-backpack');
  }

  /** Items whose title contains the given text (case-insensitive, literal match). */
  searchByTitle(text) {
    return this.items.filter({
      has: this.page.locator('.inventory_item_name', {
        hasText: new RegExp(escapeRegExp(text), 'i'),
      }),
    });
  }

  async allTitles() {
    return this.titles.allTextContents();
  }
}

module.exports = { InventoryPage };
