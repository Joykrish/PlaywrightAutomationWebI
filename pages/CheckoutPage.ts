import { expect, Page } from "@playwright/test";

export class CheckoutPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async verifyCheckoutPage() {
    await expect(
      this.page.getByRole("heading", { name: "Checkout" })
    ).toBeVisible();
  }

  async returnToHome() {
    await this.page.getByRole("link", { name: "Continue Shopping" }).click();
  }

  async proceedToCheckout() {
    //await this.page.waitForTimeout(2000); // Wait for the cart to load
    await this.page
      .getByRole("button", { name: "Proceed to checkout" })
      .click();
  }
}
