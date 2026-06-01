import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { users } from './users';

test.describe('Login Functionality', () => {

  test('@smoke User should login successfully with valid credentials', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await test.step('Open login page', async () => {
      await loginPage.goto();
      await loginPage.expectLoginPageOpened();
    });

    await test.step('Login with valid credentials', async () => {
      await loginPage.login(
        users.standardUser,
        users.password
      );
    });

    await test.step('Verify successful login', async () => {
      await loginPage.expectLoginSuccess();
    });
  });

  test('@regression Login should fail with invalid credentials', async ({ page }) => {
  test.setTimeout(60000);
  
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login(
      users.invalidUser,
      users.invalidPassword
    );

    await loginPage.expectError(
      'Username and password do not match'
    );
  });

  test('@regression Login should fail for locked out user', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login(
      users.lockedUser,
      users.password
    );

    await loginPage.expectError(
      'Sorry, this user has been locked out'
    );
  });

  test('@regression Login should fail when username and password are empty', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login('', '');

    await loginPage.expectError(
      'Username is required'
    );
  });

  test('@regression Login should fail when password is empty', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login(
      users.standardUser,
      ''
    );

    await loginPage.expectError(
      'Password is required'
    );
  });

  test('@regression Error message should close successfully', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login(
      users.invalidUser,
      users.invalidPassword
    );

    await loginPage.expectError(
      'Username and password do not match'
    );

    await loginPage.closeErrorMessage();

    await loginPage.expectErrorMessageClosed();
  });

});