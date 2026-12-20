import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("aureve-intro", "1"));
});
test("Expressive hero mood, pointer depth, expanding collections and photographic light", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.waitForTimeout(1800);
  await page.locator(".rare-hero").hover({ position: { x: 1100, y: 300 } });
  expect(
    await page
      .locator(".rare-hero")
      .evaluate((el) =>
        Number((el as HTMLElement).style.getPropertyValue("--mx")),
      ),
  ).toBeGreaterThan(0);
  await page.getByRole("button", { name: "After dark", exact: true }).click();
  await expect(page.locator(".rare-hero")).toHaveClass(/after-dark/);
  await page.waitForTimeout(1100);
  await page.screenshot({ path: "artifacts/after-dark-desktop.png" });
  await page.getByRole("button", { name: "Golden hour", exact: true }).click();
  await page.locator("#collections").scrollIntoViewIfNeeded();
  await page.locator(".product").first().hover();
  await page.waitForTimeout(900);
  const widths = await page
    .locator(".product")
    .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().width));
  expect(widths[0]).toBeGreaterThan(widths[1]);
  await page.screenshot({ path: "artifacts/collection-expanded-desktop.png" });
  const light = page.getByRole("slider", { name: "Photographic exposure" });
  await light.focus();
  await light.press("End");
  await expect(light).toHaveValue("130");
});
for (const width of [360, 390, 768, 1024, 1440]) {
  test(`Responsive presentation at ${width}px`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(
      page.getByRole("heading", { name: "Rare by nature." }),
    ).toBeVisible();
    await page.waitForTimeout(1600);
    await page.screenshot({ path: `artifacts/hero-${width}.png` });
    for (const id of ["intro", "collections", "prism", "atelier"]) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      await page.waitForTimeout(1400);
      if (id === "collections")
        await expect(page.locator(".section-heading")).toHaveClass(/visible/);
      await page.screenshot({ path: `artifacts/${id}-${width}.png` });
    }
    await page.evaluate(() => scrollTo(0, 0));
    await page.screenshot({
      path: `artifacts/full-${width}.png`,
      fullPage: true,
    });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    expect(
      await page
        .locator("img")
        .evaluateAll((imgs) =>
          imgs.every(
            (i) =>
              (i as HTMLImageElement).complete &&
              (i as HTMLImageElement).naturalWidth > 0,
          ),
        ),
    ).toBe(true);
    expect(errors).toEqual([]);
  });
}
test("Collections, search, variants, box persistence, removal and wishlist", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByLabel("Filter collections")
    .getByRole("button", { name: "Verdant", exact: true })
    .click();
  await expect(page.locator(".product")).toHaveCount(1);
  await page
    .getByRole("button", { name: "Discover The Verdant Ring", exact: true })
    .click();
  await expect(page.locator("dialog")).toBeVisible();
  await page.getByRole("button", { name: "Rose gold", exact: true }).click();
  await page.getByLabel("Ring size (Indian)").selectOption("16");
  await page.getByRole("button", { name: "Place in jewellery box" }).click();
  await expect(page.locator(".box-item")).toContainText("Rose gold · Size 16");
  await page.getByRole("button", { name: "Close dialog" }).click();
  await page.reload();
  await page
    .getByRole("button", { name: "Open jewellery box, 1 pieces" })
    .click();
  await expect(page.locator(".box-item")).toHaveCount(1);
  await page.getByRole("button", { name: "Remove", exact: true }).click();
  await expect(page.getByText("Your jewellery box is empty.")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).not.toBeVisible();
  await page.getByRole("button", { name: "Search jewellery" }).click();
  await page.getByPlaceholder("Try rings, emerald or Solstice").fill("Halo");
  await expect(page.locator(".result-item")).toHaveCount(1);
  await page.locator(".result-item").click();
  await page.getByRole("button", { name: "Save for a moment later" }).click();
  await expect(
    page.getByRole("button", { name: "Saved to your wishlist" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Wishlist, 1 pieces" }).click();
  await expect(page.locator(".result-item")).toContainText("The Halo Earrings");
});
test("Mobile navigation, touch zoom and keyboard modal containment", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .locator(".menu-links")
    .getByRole("link", { name: "The Prism" })
    .click();
  await expect(page.locator("dialog")).not.toBeVisible();
  await expect(page).toHaveURL(/#prism/);
  await page.getByRole("button", { name: "Inspect the details" }).click();
  await expect(page.locator(".prism-photo")).toHaveClass(/zoomed/);
  await page
    .getByRole("button", { name: "Discover the Solstice", exact: true })
    .click();
  for (let i = 0; i < 15; i++) {
    await page.keyboard.press("Tab");
    expect(
      await page.evaluate(() => !!document.activeElement?.closest("dialog")),
    ).toBe(true);
  }
  await page.screenshot({
    path: "artifacts/product-mobile.png",
    animations: "disabled",
  });
  await page.getByRole("button", { name: "Place in jewellery box" }).click();
  await page.screenshot({
    path: "artifacts/box-mobile.png",
    animations: "disabled",
  });
});
test("Prism, focus restoration, atelier and reduced motion", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "02 / Daylight" }).click();
  await expect(page.locator(".prism-photo img")).toHaveAttribute(
    "src",
    "/images/hero.webp",
  );
  await page.getByRole("button", { name: "Inspect the details" }).click();
  await expect(page.locator(".prism-photo")).toHaveClass(/zoomed/);
  await page.getByRole("button", { name: "Return to full view" }).click();
  await page.getByRole("button", { name: "Explore the art of making" }).click();
  await expect(page.locator(".atelier-notes")).toBeVisible();
  const trigger = page.getByRole("button", { name: "Search jewellery" });
  await trigger.click();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  expect(
    await page
      .locator(".hero-image")
      .evaluate((el) => getComputedStyle(el).animationName),
  ).toBe("none");
});
