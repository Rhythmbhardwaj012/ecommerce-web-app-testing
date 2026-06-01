import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { users } from './users';

test.describe('Add to Cart Functionality', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await test.step('Login with valid user', async () => {
      await loginPage.goto();
      await loginPage.expectLoginPageOpened();
      await loginPage.login(users.standardUser, users.password);
      await loginPage.expectLoginSuccess();
    });
  });

  test('@smoke User should add one product to cart and verify product details', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await test.step('Add Sauce Labs Backpack to cart', async () => {
      await inventoryPage.addProduct('Sauce Labs Backpack');
      await inventoryPage.expectCartCount('1');
    });

    await test.step('Open cart page', async () => {
      await inventoryPage.openCart();
      await cartPage.expectCartPageOpened();
    });

    await test.step('Verify product name and price in cart', async () => {
      await cartPage.expectProductInCart('Sauce Labs Backpack', '$29.99');
      await cartPage.expectCartItemCount(1);
    });
  });

  test('@regression User should add multiple products to cart and verify cart count', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await test.step('Add multiple products', async () => {
      await inventoryPage.addProduct('Sauce Labs Backpack');
      await inventoryPage.addProduct('Sauce Labs Bike Light');
      await inventoryPage.expectCartCount('2');
    });

    await test.step('Open cart and verify both products', async () => {
      await inventoryPage.openCart();
      await cartPage.expectCartPageOpened();

      await cartPage.expectProductInCart('Sauce Labs Backpack', '$29.99');
      await cartPage.expectProductInCart('Sauce Labs Bike Light', '$9.99');
      await cartPage.expectCartItemCount(2);
    });
  });

  test('@regression User should remove product from cart and cart should become empty', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await test.step('Add product and verify badge count', async () => {
      await inventoryPage.addProduct('Sauce Labs Backpack');
      await inventoryPage.expectCartCount('1');
    });

    await test.step('Open cart page', async () => {
      await inventoryPage.openCart();
      await cartPage.expectCartPageOpened();
      await cartPage.expectProductInCart('Sauce Labs Backpack', '$29.99');
    });

    await test.step('Remove product from cart', async () => {
      await cartPage.removeProduct('Sauce Labs Backpack');
    });

    await test.step('Verify product removed and cart badge hidden', async () => {
      await cartPage.expectCartItemCount(0);
      await cartPage.expectCartBadgeHidden();

      await expect(page.getByText('Sauce Labs Backpack')).toBeHidden();
    });
  });

  test('@regression Cart badge should update after removing one of multiple products', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await test.step('Add two products to cart', async () => {
      await inventoryPage.addProduct('Sauce Labs Backpack');
      await inventoryPage.addProduct('Sauce Labs Bike Light');
      await inventoryPage.expectCartCount('2');
    });

    await test.step('Open cart page', async () => {
      await inventoryPage.openCart();
      await cartPage.expectCartPageOpened();
      await cartPage.expectCartItemCount(2);
    });

    await test.step('Remove one product', async () => {
      await cartPage.removeProduct('Sauce Labs Backpack');
    });

    await test.step('Verify one product remains in cart', async () => {
      await cartPage.expectCartItemCount(1);
      await cartPage.expectProductInCart('Sauce Labs Bike Light', '$9.99');

      await expect(page.getByText('Sauce Labs Backpack')).toBeHidden();
    });
  });
});