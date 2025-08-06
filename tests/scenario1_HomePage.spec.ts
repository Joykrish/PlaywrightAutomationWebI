import { test } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import testData from "../data/testData.json";

test("Scenario 1 - Home Page Verification", async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.navigate();
  await homePage.verifyHomePage();
  await homePage.verifyMenuItems(testData.headerMenus);
  await homePage.expandProductsMenu();
  await homePage.verifySubMenuItems(testData.productsSubMenus);
});
