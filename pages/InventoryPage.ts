import { expect, Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;

    this.title = page.locator('[data-test="title"]');

    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');

    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  async expectInventoryPageOpened() {
    await expect(this.page).toHaveURL(/inventory/);

    await expect(this.title).toBeVisible();

    await expect(this.title).toHaveText('Products');
  }

  async addProduct(productName: string) {
    const product = this.page.locator('[data-test="inventory-item"]').filter({
      hasText: productName,
    });

    await product
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async removeProduct(productName: string) {
    const product = this.page.locator('[data-test="inventory-item"]').filter({
      hasText: productName,
    });

    await product
      .getByRole('button', { name: 'Remove' })
      .click();
  }

  async expectCartCount(count: string) {
    await expect(this.cartBadge).toBeVisible();

    await expect(this.cartBadge).toHaveText(count);
  }

  async openCart() {
    await this.cartLink.click();
  }
}