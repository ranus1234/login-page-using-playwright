/** Covers the three checkout screens: your information, overview, complete. */
class CheckoutPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;

    // Step one: your information
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.cancelButton = page.getByTestId('cancel');
    this.error = page.getByTestId('error');

    // Step two: overview
    this.items = page.getByTestId('inventory-item');
    this.names = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.subtotal = page.getByTestId('subtotal-label');
    this.tax = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');
    this.finishButton = page.getByTestId('finish');

    // Complete
    this.completeHeader = page.getByTestId('complete-header');
    this.completeText = page.getByTestId('complete-text');
    this.backHomeButton = page.getByTestId('back-to-products');
  }

  /** @param {{firstName?: string, lastName?: string, postalCode?: string}} info */
  async fillInformation({ firstName = '', lastName = '', postalCode = '' }) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
  }

  async continueToOverview(info) {
    await this.fillInformation(info);
    await this.continueButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }

  /** Parses a label like "Item total: $29.99" or "Total: $32.39" into a number. */
  static async amount(locator) {
    const text = await locator.textContent();
    return Number(text.match(/\$([\d.]+)/)[1]);
  }

  async productPrices() {
    const texts = await this.itemPrices.allTextContents();
    return texts.map((t) => Number(t.replace('$', '')));
  }
}

module.exports = { CheckoutPage };
