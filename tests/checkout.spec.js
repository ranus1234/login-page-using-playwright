const { test, expect } = require('../fixtures');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { product, customer } = require('../config/env');

// Every test starts logged in with one product already in the cart.
test.beforeEach(async ({ authenticatedInventory: inventory, cartPage }) => {
  await inventory.addToCart(product);
  await cartPage.goto();
});

test.describe('Checkout flow', () => {
  test('completes an order end to end', async ({ cartPage, checkoutPage, page }) => {
    // Cart
    await expect(page).toHaveURL(/cart\.html/);
    await expect(cartPage.names).toHaveText([product]);
    await cartPage.checkout();

    // Your information
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await checkoutPage.continueToOverview(customer);

    // Overview
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(checkoutPage.names).toHaveText([product]);
    const itemTotal = (await checkoutPage.productPrices()).reduce((a, b) => a + b, 0);
    expect(await CheckoutPage.amount(checkoutPage.subtotal)).toBeCloseTo(itemTotal, 2);
    const tax = await CheckoutPage.amount(checkoutPage.tax);
    expect(await CheckoutPage.amount(checkoutPage.total)).toBeCloseTo(itemTotal + tax, 2);
    await checkoutPage.finish();

    // Confirmation
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(checkoutPage.completeText).toBeVisible();
  });

  test('empties the cart after the order is placed', async ({
    cartPage,
    checkoutPage,
    inventoryPage,
  }) => {
    await cartPage.checkout();
    await checkoutPage.continueToOverview(customer);
    await checkoutPage.finish();
    await checkoutPage.backHomeButton.click();

    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

  test('cancelling on the information form returns to the cart', async ({
    cartPage,
    checkoutPage,
    page,
  }) => {
    await cartPage.checkout();
    await checkoutPage.cancelButton.click();

    await expect(page).toHaveURL(/cart\.html/);
    await expect(cartPage.names).toHaveText([product]);
  });
});

test.describe('Checkout information validation', () => {
  const cases = [
    {
      name: 'all fields empty',
      info: {},
      message: 'First Name is required',
    },
    {
      name: 'first name missing',
      info: { lastName: customer.lastName, postalCode: customer.postalCode },
      message: 'First Name is required',
    },
    {
      name: 'last name missing',
      info: { firstName: customer.firstName, postalCode: customer.postalCode },
      message: 'Last Name is required',
    },
    {
      name: 'postal code missing',
      info: { firstName: customer.firstName, lastName: customer.lastName },
      message: 'Postal Code is required',
    },
  ];

  for (const { name, info, message } of cases) {
    test(`shows an error when ${name}`, async ({ cartPage, checkoutPage, page }) => {
      await cartPage.checkout();
      await checkoutPage.continueToOverview(info);

      await expect(checkoutPage.error).toContainText(message);
      await expect(page).toHaveURL(/checkout-step-one\.html/);
    });
  }
});
