import { expect, Locator, Page } from "@playwright/test";
import utils from "../utils/utils";
import testData from "../data/testData.json";

export class HomePage {
  readonly page: Page;
  private homeIcon: Locator;
  private menuItems: Locator;
  private prodctsSubMenus: Locator;
  private productsSubMenuTwo: Locator;
  private productsMenu: Locator;
  private expandRangeOfProducts: Locator;
  private selectFirstProdductAvalable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.homeIcon = this.page.locator(`a[aria-label="Home"]`);
    this.menuItems = this.page.locator(
      "span.ui-c9.ui-pg.ui-qa.ui-j4.ui-ki.ui-k_.ui-j1>span"
    );
    this.productsMenu = this.menuItems.filter({ hasText: "Products" });
    this.prodctsSubMenus = this.page.locator('div[style*="--ui-sm-gap"] p');
    this.productsSubMenuTwo = this.page.locator(`//div//div//button//div//p`);
    this.expandRangeOfProducts = this.page.locator("div.ui-j3.ui-j1+button");
    this.selectFirstProdductAvalable = this.page.locator(
      `button.hbd-card-commerce__buy-button[aria-label]:not([aria-label="out-of-stock"]):not([aria-valuetext="OutOfTheStock"])`
    );
  }

  async navigate() {
    await utils.maximizeWindowF(this.page);
    await this.page.goto(testData.url);
  }

  async verifyHomePage() {
    await utils.verifyElementExists(this.homeIcon);
  }

  async verifyMenuItems(expectedMenus: string[]) {
    const menuCount = await utils.getElementCount(this.menuItems);
    console.log(`Menu count: ${menuCount}`);

    const menus: string[] = [];
    for (let i = 0; i < menuCount; i++) {
      menus.push(await this.menuItems.nth(i).innerText());
    }
    console.log("Available Menus:", menus);

    for (const menu of expectedMenus) {
      await expect(this.menuItems.filter({ hasText: menu })).toBeVisible();
    }
  }

  async expandProductsMenu() {
    await utils.hoverElement(this.productsMenu);
  }

  async verifySubMenuItems(expectedSubMenus: string[]) {
    const subMenuCount = await utils.getElementCount(this.productsSubMenuTwo);
    const subMenu: string[] = [];

    for (let i = 0; i < subMenuCount; i++) {
      const item = this.productsSubMenuTwo.nth(i);
      if (await item.isVisible()) {
        const text = await item.innerText();
        subMenu.push(text.trim());
      }
    }

    console.log("Available Sub Menus for Products:", subMenu);

    for (const item of expectedSubMenus) {
      await expect(
        this.prodctsSubMenus.filter({ hasText: item }).first()
      ).toBeVisible();
    }
  }

  async setPriceSlider(minValue: number, maxValue: number): Promise<void> {
    const handles = this.page.locator(".noUi-handle");
    await handles.first().waitFor({ state: "visible" });

    const bar = this.page.locator(".noUi-base");
    await bar.waitFor({ state: "visible" });

    const barBox = await bar.boundingBox();
    if (!barBox) {
      throw new Error("Slider track not found");
    }

    const minSliderVal = 130;
    const maxSliderVal = 1500;

    const valueToX = (value: number): number => {
      const percent = (value - minSliderVal) / (maxSliderVal - minSliderVal);
      return barBox.x + percent * barBox.width;
    };

    // Move minimum slider handle
    const minHandle = handles.nth(0);
    await minHandle.waitFor({ state: "visible" });
    const minHandleBox = await minHandle.boundingBox();
    if (!minHandleBox) {
      throw new Error("Min slider handle not found");
    }

    await this.page.mouse.move(
      minHandleBox.x + minHandleBox.width / 2,
      minHandleBox.y + minHandleBox.height / 2
    );
    await this.page.mouse.down();
    const targetXMin = valueToX(minValue);
    await this.page.mouse.move(
      targetXMin,
      minHandleBox.y + minHandleBox.height / 2,
      {
        steps: 10,
      }
    );
    await this.page.mouse.up();

    // Move maximum slider handle
    const maxHandle = handles.nth(1);
    await maxHandle.waitFor({ state: "visible" });
    const maxHandleBox = await maxHandle.boundingBox();
    if (!maxHandleBox) {
      throw new Error("Max slider handle not found");
    }

    await this.page.mouse.move(
      maxHandleBox.x + maxHandleBox.width / 2,
      maxHandleBox.y + maxHandleBox.height / 2
    );
    await this.page.mouse.down();
    const targetXMax = valueToX(maxValue);
    await this.page.mouse.move(
      targetXMax,
      maxHandleBox.y + maxHandleBox.height / 2,
      {
        steps: 10,
      }
    );
    await this.page.mouse.up();
  }

  async scrollandClickExpandRangeofProducts() {
    await utils.maximizeWindowF(this.page);
    // Scroll the page to coordinates (0, 1000)
    await this.page.evaluate(() => window.scrollTo(0, 1000));

    // Scroll an element into view
    await this.expandRangeOfProducts.scrollIntoViewIfNeeded();

    //await t.click(this.expandRangeOfProducts);
    await utils.clickElement(this.page, this.expandRangeOfProducts);
  }

  async searchExpandRangeofProductsandClick(ProductName: string) {
    await this.page
      .locator("text=Explore our range of products")
      .scrollIntoViewIfNeeded();
    await this.page.getByRole("link", { name: ProductName }).first().click();
  }

  async selectFirstProduct() {
    await utils.verifyElementExists(this.selectFirstProdductAvalable.first());
    //await t.click(this.selectFirstProdductAvalable);
    await utils.clickElement(
      this.page,
      this.selectFirstProdductAvalable.first()
    );
  }
}
