class LoginPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.username = page.getByTestId('username');
    this.password = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.error = page.getByTestId('error');
    this.errorButton = page.getByTestId('error-button');
  }

  async goto() {
    await this.page.goto('/');
  }

  async dismissError() {
    await this.errorButton.click();
  }

  /**
   * @param {string} user
   * @param {string} pass
   */
  async login(user, pass) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };
