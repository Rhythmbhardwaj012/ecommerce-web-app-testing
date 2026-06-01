import { expect, Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartItems: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;

    this.title = page.locator('[data-test="title"]');

    this.cartItems = page.locator('[data-test="inventory-item"]');

    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async expectCartPageOpened() {
    await expect(this.page).toHaveURL(/cart/);

    await expect(this.title).toBeVisible();

    await expect(this.title).toHaveText('Your Cart');
  }

  async expectProductInCart(
    productName: string,
    productPrice: string
  ) {
    const product = this.page
      .locator('[data-test="inventory-item"]')
      .filter({
        hasText: productName,
      });

    await expect(product).toBeVisible();

    await expect(
      product.locator('[data-test="inventory-item-name"]')
    ).toHaveText(productName);

    await expect(
      product.locator('[data-test="inventory-item-price"]')
    ).toHaveText(productPrice);
  }

  async removeProduct(productName: string) {
    const product = this.page
      .locator('[data-test="inventory-item"]')
      .filter({
        hasText: productName,
      });

    await product
      .getByRole('button', { name: 'Remove' })
      .click();
  }

  async expectCartItemCount(count: number) {
    await expect(this.cartItems).toHaveCount(count);
  }

  async expectCartBadgeHidden() {
    await expect(this.cartBadge).toHaveCount(0);
  }
}