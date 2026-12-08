// Central place for environment-driven test data. Override via env vars (e.g. in CI).
module.exports = {
  credentials: {
    username: process.env.APP_USER || 'standard_user',
    password: process.env.APP_PASS || 'secret_sauce',
  },
  customer: {
    firstName: process.env.CUSTOMER_FIRST_NAME || 'Test',
    lastName: process.env.CUSTOMER_LAST_NAME || 'User',
    postalCode: process.env.CUSTOMER_POSTAL_CODE || '12345',
  },
  product: process.env.PRODUCT || 'Sauce Labs Backpack',
};
