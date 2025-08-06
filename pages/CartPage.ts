import { expect, Locator, Page } from "@playwright/test";
import utils from "../utils/utils";

export class CartPage {
  readonly page: Page;

  private cartItemsCount: Locator;
  private cartIcon: Locator;
  private deleteItemButton: Locator;
  private confirmCartEmpty: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItemsCount = this.page
      .locator('div[role="status"] [data-cy="text"]')
      .filter({ hasText: /^\d+$/ });
    this.cartIcon = this.page.locator(`button[aria-label="Shopping cart"]`);
    this.deleteItemButton = this.page.locator(
      `.product-card-btn.remove-btn-lg.remove-product.btn.btn-light[aria-label*="Remove product"]`
    );
    this.confirmCartEmpty = this.page.locator(`div.col-12.text-left>h2.h4`);
  }

  async openCart() {
    await utils.clickElement(this.page, this.cartIcon);
  }

  async getTheCountOfProductsFromCart() {
    return await this.cartItemsCount.innerText();
  }
  async verifyCartCount(expectedCount: string) {
    console.log("Expected Count:", await this.getTheCountOfProductsFromCart());
    const cartCount = await this.getTheCountOfProductsFromCart();
    console.log("Cart Count:", cartCount);
    expect(cartCount).toBe(expectedCount);
  }

  async proceedToCheckout() {
    await this.page
      .getByRole("button", { name: "Proceed to checkout" })
      .click();
  }

  async deleteItem() {
    await utils.clickElement(this.page, this.deleteItemButton);
  }

  async verifyCartEmpty() {
    const isEmpty = await utils.verifyText(
      this.confirmCartEmpty,
      "Your basket is empty",
      "partial"
    );
    await expect(this.confirmCartEmpty).toHaveText("Your basket is empty");
  }
}
