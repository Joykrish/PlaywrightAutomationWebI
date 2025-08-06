import { expect, Locator, Page } from "@playwright/test";
import utils from "../utils/utils";
export class ProductPage {
  readonly page: Page;
  private searchIcon: Locator;
  private firstProduct: Locator;
  private productPrice: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchIcon = this.page.locator(
      `button.ui-n3.ui-jm.ui-jq.ui-n4[aria-label="Open search"]`
    );
    this.firstProduct = this.page
      .locator(`//a[@class="ui-et ui-c9 ui-c-"]`)
      .nth(0);
    this.productPrice = this.page.locator(`div[style*="--ui-sm-gap:"]>span`);
  }

  async searchProduct(productName: string) {
    await this.searchIcon.click();
    await this.page
      .getByPlaceholder("What are you looking for?")
      .fill(productName);
    await this.page.keyboard.press("Enter");
  }

  async selectFirstProduct() {
    await utils.clickElement(this.page, this.firstProduct);
  }

  async verifyProductDetails() {
    await this.page.waitForTimeout(5000); // Wait for product price to load
    //if price is not visible
    if (!(await this.productPrice.first().isVisible())) {
      console.log("Price tag is not visible");
      return;
    } else {
      console.log("Price tag is visible");
    }
  }

  async addToBasket() {
    await this.page.getByRole("button", { name: "Add to basket" }).click();
  }
}
