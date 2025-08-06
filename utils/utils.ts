import { Page, Locator, expect } from "@playwright/test";

async function waitForElement(page: Page, locator: Locator, timeout = 60000) {
  try {
    await expect(locator).toBeVisible({ timeout });
  } catch (error) {
    console.error(`waitForElement failed: ${error}`);
    throw error;
  }
}

async function clickElement(page: Page, locator: Locator) {
  try {
    await expect(locator).toBeVisible();
    await locator.click();
  } catch (error) {
    console.error(`clickElement failed: ${error}`);
    throw error;
  }
}

async function typeText(page: Page, locator: Locator, text: string) {
  try {
    await expect(locator).toBeVisible();
    await locator.fill(text);
  } catch (error) {
    console.error(`typeText failed: ${error}`);
    throw error;
  }
}

async function verifyText(
  locator: Locator,
  expectedText: string,
  exactOrPartial: string
) {
  try {
    const actualText = await locator.innerText();
    console.log(`Actual Text: ${actualText}`);
    if (exactOrPartial === "exact") {
      expect(actualText).toBe(expectedText);
    } else {
      expect(actualText).toContain(expectedText);
    }
  } catch (error) {
    console.error(`verifyText failed: ${error}`);
    throw error;
  }
}

async function verifyElementExists(locator: Locator) {
  try {
    await expect(locator).toBeVisible();
  } catch (error) {
    console.error(`verifyElementExists failed: ${error}`);
    throw error;
  }
}

async function verifyElementNotExists(locator: Locator) {
  try {
    await expect(locator).not.toBeVisible();
  } catch (error) {
    console.error(`verifyElementNotExists failed: ${error}`);
    throw error;
  }
}

async function verifyElementWithText(locator: Locator, expectedText: string) {
  try {
    const actualText = await locator.innerText();
    expect(actualText).toContain(expectedText);
  } catch (error) {
    console.error(`verifyElementWithText failed: ${error}`);
    throw error;
  }
}

async function verifyElementWithRegex(locator: Locator, regex: RegExp) {
  try {
    const actualText = await locator.innerText();
    expect(actualText).toMatch(regex);
  } catch (error) {
    console.error(`verifyElementWithRegex failed: ${error}`);
    throw error;
  }
}

async function maximizeWindowF(page: Page) {
  try {
    // Try to maximize the window using the Chrome DevTools Protocol (works for Chromium-based browsers)
    const session = await page.context().newCDPSession(page);
    const { windowId } = await session.send("Browser.getWindowForTarget");
    await session.send("Browser.setWindowBounds", {
      windowId,
      bounds: { windowState: "maximized" },
    });
  } catch (error) {
    // Fallback to setting a large viewport if CDP is not available
    try {
      await page.setViewportSize({ width: 1920, height: 1080 });
    } catch (innerError) {
      console.error(
        `maximizeWindowF failed: ${error} | Fallback failed: ${innerError}`
      );
      throw innerError;
    }
  }
}

async function scrollToElement(page: Page, locator: Locator) {
  try {
    await locator.scrollIntoViewIfNeeded();
  } catch (error) {
    console.error(`scrollToElement failed: ${error}`);
    throw error;
  }
}

async function hoverElement(locator: Locator) {
  try {
    await locator.hover();
  } catch (error) {
    console.error(`hoverElement failed: ${error}`);
    throw error;
  }
}

async function waitForPageLoad(page: Page, timeout = 10000) {
  try {
    await page.waitForLoadState("load", { timeout });
  } catch (error) {
    console.error(`waitForPageLoad failed: ${error}`);
    throw error;
  }
}

async function navigateTo(page: Page, url: string) {
  try {
    await page.goto(url);
  } catch (error) {
    console.error(`navigateTo failed: ${error}`);
    throw error;
  }
}

async function verifyPageTitle(page: Page, expectedTitle: string) {
  try {
    const title = await page.title();
    expect(title).toBe(expectedTitle);
  } catch (error) {
    console.error(`verifyPageTitle failed: ${error}`);
    throw error;
  }
}

async function clickAndWait(page: Page, locator: Locator, waitTime = 1000) {
  try {
    await locator.click();
    await page.waitForTimeout(waitTime);
  } catch (error) {
    console.error(`clickAndWait failed: ${error}`);
    throw error;
  }
}

async function clearInput(locator: Locator) {
  try {
    await locator.fill("");
  } catch (error) {
    console.error(`clearInput failed: ${error}`);
    throw error;
  }
}

async function selectDropdownOption(locator: Locator, optionText: string) {
  try {
    await locator.selectOption({ label: optionText });
  } catch (error) {
    console.error(`selectDropdownOption failed: ${error}`);
    throw error;
  }
}

async function verifyElementAttribute(
  locator: Locator,
  attribute: string,
  expectedValue: string
) {
  try {
    const actualValue = await locator.getAttribute(attribute);
    expect(actualValue).toBe(expectedValue);
  } catch (error) {
    console.error(`verifyElementAttribute failed: ${error}`);
    throw error;
  }
}

async function verifyElementStyle(
  locator: Locator,
  styleProperty: string,
  expectedValue: string
) {
  try {
    const actualValue = await locator.evaluate(
      (el, prop) => window.getComputedStyle(el).getPropertyValue(prop),
      styleProperty
    );
    expect(actualValue).toBe(expectedValue);
  } catch (error) {
    console.error(`verifyElementStyle failed: ${error}`);
    throw error;
  }
}

async function verifyElementVisibility(locator: Locator) {
  try {
    await expect(locator).toBeVisible();
  } catch (error) {
    console.error(`verifyElementVisibility failed: ${error}`);
    throw error;
  }
}

async function verifyElementNotVisible(locator: Locator) {
  try {
    await expect(locator).not.toBeVisible();
  } catch (error) {
    console.error(`verifyElementNotVisible failed: ${error}`);
    throw error;
  }
}

async function waitForSelector(locator: Locator, timeout = 60000) {
  try {
    await locator.waitFor({ state: "visible", timeout });
  } catch (error) {
    console.error(`waitForSelector failed: ${error}`);
    throw error;
  }
}

async function getElementCount(locator: Locator): Promise<number> {
  try {
    return await locator.count();
  } catch (error) {
    console.error(`getElementCount failed: ${error}`);
    throw error;
  }
}

export default {
  waitForElement,
  clickElement,
  typeText,
  verifyText,
  verifyElementExists,
  verifyElementNotExists,
  verifyElementWithText,
  verifyElementWithRegex,
  maximizeWindowF,
  scrollToElement,
  hoverElement,
  waitForPageLoad,
  navigateTo,
  verifyPageTitle,
  clickAndWait,
  clearInput,
  selectDropdownOption,
  verifyElementAttribute,
  verifyElementStyle,
  verifyElementVisibility,
  verifyElementNotVisible,
  waitForSelector,
  getElementCount,
};
