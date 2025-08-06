import { test, expect } from "@playwright/test";
import { CheckoutPage } from "../pages/CheckoutPage";
import { HomePage } from "../pages/HomePage";
import testData from "../data/testData.json";

test("Scenario 3 - Explore Products and Apply Filter", async ({ page }) => {
  const checkoutPage = new CheckoutPage(page);

  const homePage = new HomePage(page);
  await homePage.navigate();
  await homePage.scrollandClickExpandRangeofProducts();

  await homePage.searchExpandRangeofProductsandClick(
    testData.expandSectionProduct
  );
  await homePage.selectFirstProduct();
  await checkoutPage.proceedToCheckout();

  await checkoutPage.verifyCheckoutPage();
  await checkoutPage.returnToHome();
});
