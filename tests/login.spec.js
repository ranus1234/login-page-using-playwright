const { test, expect } = require('../fixtures');
const { credentials } = require('../config/env');

const LOCKED_OUT_USER = 'locked_out_user';

test.describe('Login', () => {
  // Login tests need a logged-out browser, so drop the shared session.
  test.use({ storageState: { cookies: [], origins: [] } });

  test('logs in successfully', async ({ loginPage, page }) => {
    await loginPage.login(credentials.username, credentials.password);
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test.describe('validation errors', () => {
    const cases = [
      {
        name: 'both fields are empty',
        user: '',
        pass: '',
        message: 'Epic sadface: Username is required',
      },
      {
        name: 'only the username is filled',
        user: credentials.username,
        pass: '',
        message: 'Epic sadface: Password is required',
      },
      {
        name: 'the credentials are wrong',
        user: 'wrong_user',
        pass: 'wrong_password',
        message: 'Epic sadface: Username and password do not match any user in this service',
      },
      {
        name: 'the password is wrong for a valid user',
        user: credentials.username,
        pass: 'wrong_password',
        message: 'Epic sadface: Username and password do not match any user in this service',
      },
      {
        name: 'the user is locked out',
        user: LOCKED_OUT_USER,
        pass: credentials.password,
        message: 'Epic sadface: Sorry, this user has been locked out.',
      },
    ];

    for (const { name, user, pass, message } of cases) {
      test(`shows an error when ${name}`, async ({ loginPage, page }) => {
        await loginPage.login(user, pass);

        await expect(loginPage.error).toHaveText(message);
        await expect(loginPage.username).toHaveClass(/error/);
        await expect(loginPage.password).toHaveClass(/error/);
        await expect(page).not.toHaveURL(/inventory\.html/);
      });
    }

    test('closing the error message removes it', async ({
      loginPage,
    }) => {
      await loginPage.login('', '');
      await expect(loginPage.error).toBeVisible();

      await loginPage.dismissError();

      await expect(loginPage.error).toHaveCount(0);
    });
  });
});
