import { test, expect } from "@playwright/test";
import { test as base } from "@playwright/test";
base.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("aureve-intro", "1"));
});
import AxeBuilder from "@axe-core/playwright";
test("WCAG A/AA automated checks on page and product dialog", async ({
  page,
}) => {
  await page.goto("/");
  await page.emulateMedia({ reducedMotion: "reduce" });
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(results.violations).toEqual([]);
  await page.getByRole("button", { name: "View the Solstice Ring" }).click();
  const detail = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(detail.violations).toEqual([]);
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Search jewellery" }).click();
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.keyboard.press("Escape");
  await page
    .getByRole("button", { name: "Open jewellery box, 0 pieces" })
    .click();
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
});
