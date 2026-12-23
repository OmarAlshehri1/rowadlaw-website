import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "@playwright/test";
import { localHref, routes } from "../lib/routes";

// The scanner is injected by Playwright. CSP enforcement is tested separately
// using a regular context in routes.spec.ts and security.spec.ts.
test.use({ bypassCSP: true });

for (const locale of ["ar", "en"] as const) {
  for (const route of routes) {
    test(`axe ${locale} ${route || "home"}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(localHref(locale, route));
      for (const [width, height] of [[1440, 900], [390, 844]]) {
        await page.setViewportSize({ width, height });
        await page.evaluate(() => document.fonts.ready);
        const result = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();
        expect(result.violations, `${width}×${height} ${result.violations.map(v => v.id).join(", ")}`).toEqual([]);
      }
    });
  }
}

test("keyboard skip link and modal semantics", async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto("/en");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip-link")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main")).toBeInViewport();
  await expect(page.locator("#main")).toBeFocused();
  await page.locator(".header .menu-trigger").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("dialog")).toBeVisible();
  const result = await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
  expect(result.violations).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(page.locator(".header .menu-trigger")).toBeFocused();
});
