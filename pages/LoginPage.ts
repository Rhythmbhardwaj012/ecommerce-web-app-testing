import { expect, Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly errorButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.usernameInput = page.locator('[data-test="username"]');

    this.passwordInput = page.locator('[data-test="password"]');

    this.loginButton = page.locator('[data-test="login-button"]');

    this.errorMessage = page.locator('[data-test="error"]');

    this.errorButton = page.locator('[data-test="error-button"]');
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);

    await this.passwordInput.fill(password);

    await this.loginButton.click();
  }

  async expectLoginPageOpened() {
    await expect(this.page).toHaveURL(/saucedemo/);

    await expect(this.usernameInput).toBeVisible();

    await expect(this.passwordInput).toBeVisible();

    await expect(this.loginButton).toBeVisible();
  }

  async expectLoginSuccess() {
    await this.page.waitForURL(/inventory/, {
      timeout: 15000,
    });

    await expect(this.page).toHaveURL(/inventory/);

    await expect(this.page).toHaveTitle(/Swag Labs/);
  }

  async expectError(message: string) {
    await expect(this.errorMessage).toBeVisible({
      timeout: 10000,
    });

    await expect(this.errorMessage).toContainText(message);
  }

  async closeErrorMessage() {
    await this.errorButton.click();
  }

  async expectErrorMessageClosed() {
    await expect(this.errorMessage).toBeHidden();
  }
}