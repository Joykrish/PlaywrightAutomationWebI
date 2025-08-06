import { test } from "@playwright/test";
import { ProductPage } from "../pages/ProductPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { HomePage } from "../pages/HomePage";

test("Scenario 5 - Delete Product from Cart", async ({ page }) => {
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const homePage = new HomePage(page);

  await homePage.navigate();
  await productPage.searchProduct("Husqvarna 120 Mark 2");
  await productPage.selectFirstProduct();
  await productPage.verifyProductDetails();

  await productPage.addToBasket();
  await cartPage.proceedToCheckout();
  await checkoutPage.verifyCheckoutPage();

  await checkoutPage.returnToHome();
  await cartPage.verifyCartCount("1"); // Verify item is in cart
  await cartPage.openCart();

  await cartPage.proceedToCheckout();
  await cartPage.deleteItem();

  await cartPage.verifyCartEmpty();
});
