import { test, expect, type Page } from "@playwright/test";

async function scrollProgress(page: Page, progress: number) {
  await page.evaluate(value => {
    const track = document.querySelector<HTMLElement>(".hero-track")!;
    window.scrollTo(0, (track.offsetHeight - window.innerHeight) * value);
  }, progress);
  await page.waitForTimeout(450);
}

for (const locale of ["ar", "en"] as const) {
  for (const [width, height] of [[1920,1080],[1440,900],[1366,768],[768,1024],[430,932],[390,844],[360,800]]) {
    test(`${locale} aperture and layout ${width}×${height}`, async ({page}) => {
      await page.setViewportSize({width,height});
      await page.goto(locale === "ar" ? "/" : "/en");
      await expect(page.locator("html")).toHaveAttribute("dir", locale === "ar" ? "rtl" : "ltr");
      await page.waitForTimeout(950);
      const frame = page.locator(".hero-frame");
      const start = (await frame.boundingBox())!;
      await scrollProgress(page,.25);
      const quarter = (await frame.boundingBox())!;
      await scrollProgress(page,.5);
      const mid = (await frame.boundingBox())!;
      await scrollProgress(page,.75);
      const near = (await frame.boundingBox())!;
      await scrollProgress(page,1);
      const end = (await frame.boundingBox())!;
      expect(quarter.width).toBeGreaterThan(start.width);
      expect(mid.width).toBeGreaterThan(quarter.width);
      expect(near.width).toBeGreaterThan(mid.width);
      expect(end.width).toBeGreaterThan(near.width);
      expect(end.width).toBeCloseTo(width,0);
      expect(end.height).toBeCloseTo(height,0);
      await scrollProgress(page,.5);
      expect((await frame.boundingBox())!.width).toBeCloseTo(mid.width,0);
      await scrollProgress(page,0);
      expect((await frame.boundingBox())!.width).toBeCloseTo(start.width,0);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
    });
  }
}
test("menu keyboard, page navigation and locale restoration", async ({page}) => {
  await page.goto("/");
  const button = page.locator(".header .menu-trigger");
  await button.click();
  await expect(page.locator("dialog")).toBeVisible();
  await page.keyboard.press("Tab");
  expect(await page.evaluate(()=>document.activeElement?.closest("dialog") !== null)).toBe(true);
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).not.toBeVisible();
  await expect(button).toBeFocused();
  await scrollProgress(page,.5);
  await page.locator(".header .language").click();
  await expect(page).toHaveURL(/\/en$/);
  await page.waitForTimeout(800);
  expect(await page.evaluate(()=>scrollY/(document.querySelector<HTMLElement>(".hero-track")!.offsetHeight-innerHeight))).toBeCloseTo(.5,1);
  await page.locator(".header .menu-trigger").click();
  await page.locator("dialog a[href='/en/about']").click();
  await expect(page.locator("dialog")).not.toBeVisible();
  await expect(page).toHaveURL(/\/en\/about$/);
  await expect(page.locator("h1")).toBeInViewport();
});
test("resize preserves aperture progress and fast scroll releases", async ({page}) => {
  await page.goto("/");
  await page.waitForTimeout(600);
  await scrollProgress(page,.5);
  await page.setViewportSize({width:390,height:844});
  await page.waitForTimeout(700);
  expect(await page.evaluate(()=>scrollY/(document.querySelector<HTMLElement>(".hero-track")!.offsetHeight-innerHeight))).toBeCloseTo(.5,1);
  await page.evaluate(()=>window.scrollTo(0, document.body.scrollHeight));
  await expect(page.locator("#footer")).toBeInViewport();
  await scrollProgress(page,0);
  await expect(page.locator("h1")).toBeInViewport();
});
test("reduced motion has a natural static layout", async ({page}) => {
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  await expect(page.locator(".hero-stage")).toHaveCSS("position","relative");
  await expect(page.locator("h1")).toBeInViewport();
  await page.locator(".hero-bottom a").click();
  await expect(page.locator("#about-heading")).toBeInViewport();
});
test("complete homepage navigation, practice disclosure and contact links", async ({page}) => {
  await page.goto("/");
  for (const id of ["about","services","approach","team","contact","footer"]) await expect(page.locator("#"+id)).toBeAttached();
  await page.locator("#services").scrollIntoViewIfNeeded();
  await expect(page.locator("#services-heading")).toBeInViewport();
  await expect(page.locator(".practice-row")).toHaveCount(6);
  await page.locator(".services-toggle").click();
  await expect(page.locator(".practice-row")).toHaveCount(12);
  await page.locator("#tax summary").click();
  await expect(page.locator("#tax")).toHaveAttribute("open","");
  await expect(page.locator("#contact a[href='tel:+966533672365']")).toBeAttached();
  await expect(page.locator("#contact a[href='https://wa.me/966544666106']")).toBeAttached();
  await page.locator(".header .language").click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("#services")).toBeInViewport();
});

test("mobile touch opens navigation and disclosures in both languages", async ({browser}) => {
  const context = await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,baseURL:process.env.PLAYWRIGHT_BASE_URL??"http://127.0.0.1:3000"});
  const page = await context.newPage();
  for (const route of ["/","/en"]) {
    await page.goto(route);
    await page.locator(".header .menu-trigger").tap();
    await expect(page.locator("dialog")).toBeVisible();
    await page.locator(`dialog a[href="${route === "/" ? "" : "/en"}/practice-areas"]`).tap();
    await expect(page.locator("dialog")).not.toBeVisible();
    await expect(page.locator(".practice-index-row")).toHaveCount(12);
    await page.goto(route);
    await page.locator("#litigation summary").tap();
    await expect(page.locator("#litigation")).toHaveAttribute("open","");
    await page.locator(".services-toggle").tap();
    await expect(page.locator(".practice-row")).toHaveCount(12);
  }
  await context.close();
});

test("homepage and language navigation work with storage disabled", async ({page}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "sessionStorage", {
      get() { throw new DOMException("Storage is disabled", "SecurityError"); },
    });
  });
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  const frame = page.locator(".hero-frame");
  const start = (await frame.boundingBox())!;
  await scrollProgress(page, 1);
  expect((await frame.boundingBox())!.width).toBeGreaterThan(start.width);
  await scrollProgress(page, 0);
  await page.locator(".header .language").click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("h1")).toBeVisible();
  expect(errors).toEqual([]);
});
