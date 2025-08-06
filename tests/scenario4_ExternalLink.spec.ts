import { test, expect } from "@playwright/test";
import { FooterPage } from "../pages/FooterPage";
import { HomePage } from "../pages/HomePage";
import utils from "../utils/utils";
test("Scenario 4 - External Link Navigation", async ({ page, context }) => {
  const footerPage = new FooterPage(page);
  const homePage = new HomePage(page);
  await homePage.navigate();

  await footerPage.scrollToFaceBookIcon();

  const [newPage] = await Promise.all([
    context.waitForEvent("page"),
    footerPage.clickFacebookIcon(),
  ]);

  await newPage.waitForLoadState();
  expect(newPage.url()).toContain("www.facebook.com");
});
