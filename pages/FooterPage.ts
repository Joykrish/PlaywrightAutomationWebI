import { Locator, Page } from "@playwright/test";
import utils from "../utils/utils";

export class FooterPage {
  readonly page: Page;
  private facebookIcon: Locator;

  constructor(page: Page) {
    this.page = page;
    this.facebookIcon = page.locator('a[href*="facebook.com"]');
  }

  async clickFacebookIcon() {
    await utils.clickElement(this.page, this.facebookIcon);
  }

  async scrollToFaceBookIcon() {
    await utils.scrollToElement(this.page, this.facebookIcon);
  }
}
