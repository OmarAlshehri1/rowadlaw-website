import { test, expect, type Page } from "@playwright/test";

async function scrollHero(page: Page, progress: number) {
  await page.evaluate(value => {
    const hero = document.querySelector<HTMLElement>(".cinematic-hero")!;
    window.scrollTo(0, hero.offsetHeight * value);
  }, progress);
  await page.waitForTimeout(600);
}

const viewports = [[320,568],[360,800],[375,812],[390,844],[414,896],[430,932],[768,1024],[1024,768],[1366,768],[1440,900],[1920,1080]];
for (const locale of ["ar", "en"] as const) {
  for (const [width, height] of viewports) {
    test(`${locale} cinematic hero and navigation ${width}×${height}`, async ({page}) => {
      await page.setViewportSize({width,height});
      await page.goto(locale === "ar" ? "/" : "/en");
      await expect(page.locator("html")).toHaveAttribute("dir", locale === "ar" ? "rtl" : "ltr");
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1200);
      const hero = page.locator(".cinematic-hero");
      const bounds = (await hero.boundingBox())!;
      expect(bounds.width).toBe(width);
      expect(bounds.height).toBeGreaterThanOrEqual(height);
      expect(bounds.y).toBe(0);
      await expect(page.locator(".cinematic-cta, .cinematic-kicker")).toHaveCount(0);
      await expect(page.locator(".cinematic-bottom a")).toBeInViewport();
      const photo=page.locator(".cinematic-photo img");
      expect(await photo.evaluate(image => (image as HTMLImageElement).currentSrc)).toContain("hero-ar.webp");
      if(locale==="ar") expect(await page.locator("h1").evaluate(el=>getComputedStyle(el).fontFamily)).toContain("Almarai");
      const first = (await page.locator(".headline-mask").first().boundingBox())!;
      const second = (await page.locator(".headline-mask").last().boundingBox())!;
      expect(second.y).toBeGreaterThan(first.y);
      expect(second.x).toBeGreaterThanOrEqual(0);
      expect(second.x + second.width).toBeLessThanOrEqual(width + 1);
      if(width>=1024){
        await expect(page.locator(".header .contact-action")).toBeVisible();
        expect(Math.min(first.x+first.width,second.x+second.width)).toBeLessThanOrEqual(Math.max(first.x,second.x));
        await expect(page.locator(".desktop-nav a")).toHaveCount(5);
        await expect(page.locator(".desktop-nav")).toBeVisible();
        await expect(page.locator(".header .menu-trigger")).toBeHidden();
      } else {
        await expect(page.locator(".header .menu-trigger")).toBeVisible();
        await expect(page.locator(".desktop-nav")).toBeHidden();
      }
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
      const initial=await page.locator(".cinematic-photo").evaluate(el=>getComputedStyle(el).transform);
      await scrollHero(page,.55);
      expect(await page.locator(".cinematic-photo").evaluate(el=>getComputedStyle(el).transform)).not.toBe(initial);
      await scrollHero(page,1.05);
      await expect(page.locator("#about-heading")).toBeInViewport();
      await scrollHero(page,0);
      expect(await page.evaluate(()=>window.scrollY)).toBe(0);
      await expect(page.locator(".cinematic-cta, .cinematic-kicker")).toHaveCount(0);
      await expect(page.locator(".cinematic-bottom a")).toBeInViewport();
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
    });
  }
}

test("mobile menu keyboard, page navigation and locale restoration", async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  const button=page.locator(".header .menu-trigger");
  await button.click();
  await expect(page.locator("dialog")).toBeVisible();
  await page.keyboard.press("Tab");
  expect(await page.evaluate(()=>document.activeElement?.closest("dialog")!==null)).toBe(true);
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).not.toBeVisible();
  await expect(button).toBeFocused();
  await scrollHero(page,.5);
  await page.locator(".header .language").click();
  await expect(page).toHaveURL(/\/en$/);
  await page.waitForTimeout(800);
  expect(await page.evaluate(()=>scrollY/document.querySelector<HTMLElement>(".cinematic-hero")!.offsetHeight)).toBeCloseTo(.5,1);
  await page.locator(".header .menu-trigger").click();
  await page.locator("dialog a[href='/en/about']").click();
  await expect(page.locator("dialog")).not.toBeVisible();
  await expect(page).toHaveURL(/\/en\/about$/);
  await expect(page.locator("h1")).toBeInViewport();
});

test("resize closes mobile dialog and natural scrolling releases", async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  await page.locator(".header .menu-trigger").click();
  await expect(page.locator("dialog")).toBeVisible();
  await page.setViewportSize({width:1440,height:900});
  await expect(page.locator("dialog")).not.toBeVisible();
  await expect(page.locator(".desktop-nav")).toBeVisible();
  await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
  await expect(page.locator("#footer")).toBeInViewport();
  await scrollHero(page,0);
  await expect(page.locator("h1")).toBeInViewport();
});
test("reduced motion preserves the full photograph and natural navigation", async ({page}) => {
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  await expect(page.locator(".cinematic-hero")).toHaveCSS("position","relative");
  await expect(page.locator(".cinematic-photo")).toHaveCSS("transform","none");
  await expect(page.locator("h1")).toBeInViewport();
  await page.locator(".cinematic-bottom a").click();
  await expect(page.locator("#about-heading")).toBeInViewport();
});

test("restored homepage information, all practice destinations and contact links", async ({page}) => {
  await page.goto("/");
  for(const id of ["about","achievements","identity","services","approach","contact","footer"]) await expect(page.locator("#"+id)).toBeAttached();
  await expect(page.locator("#team")).toHaveCount(0);
  await expect(page.locator("#testimonials")).toHaveCount(0);
  await expect(page.locator(".achievement")).toHaveCount(4);
  await expect(page.locator(".stat-number")).toHaveCount(4);
  await expect(page.locator(".identity-content article")).toHaveCount(3);
  await expect(page.locator(".practice-category")).toHaveCount(6);
  await expect(page.locator(".category-links a")).toHaveCount(12);
  await expect(page.locator("#contact a[href='tel:+966533672365']")).toBeAttached();
  await expect(page.locator("#contact a[href='https://wa.me/966544666106']")).toBeAttached();
  await expect(page.locator("#contact a[href*='google.com/maps']")).toBeAttached();
  await page.locator("#services-heading").scrollIntoViewIfNeeded();
  await page.locator(".header .language").click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("#services")).toBeInViewport();
  await expect(page.locator(".practice-category")).toHaveCount(6);
});

test("mobile touch opens navigation and service destinations in both languages", async ({browser}) => {
  const context = await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,baseURL:process.env.PLAYWRIGHT_BASE_URL??"http://127.0.0.1:3000"});
  const page = await context.newPage();
  for (const route of ["/","/en"]) {
    await page.goto(route);
    await page.locator(".header .menu-trigger").tap();
    await expect(page.locator("dialog")).toBeVisible();
    await page.locator(`dialog a[href="${route === "/" ? "" : "/en"}/practice-areas"]`).tap();
    await expect(page.locator("dialog")).not.toBeVisible();
    await expect(page.locator(".practice-card")).toHaveCount(12);
    await page.goto(route);
    await page.locator(`.category-links a[href="${route === "/" ? "" : "/en"}/practice-areas/litigation"]`).tap();
    await expect(page).toHaveURL(/\/practice-areas\/litigation$/);
  }
  await context.close();
});

test("homepage and language navigation work with storage disabled", async ({page}) => {
  await page.addInitScript(() => Object.defineProperty(window,"sessionStorage",{get(){throw new DOMException("Storage is disabled","SecurityError");}}));
  const errors:string[]=[];
  page.on("pageerror",error=>errors.push(error.message));
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  await scrollHero(page,1.05);
  await expect(page.locator("#about-heading")).toBeInViewport();
  await scrollHero(page,0);
  await page.locator(".header .language").click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("h1")).toBeVisible();
  expect(errors).toEqual([]);
});

test("owner-confirmed figures remain available with reduced motion and without JavaScript", async ({browser}) => {
  for (const javaScriptEnabled of [true,false]) {
    const context=await browser.newContext({javaScriptEnabled,reducedMotion:"reduce",baseURL:process.env.PLAYWRIGHT_BASE_URL??"http://127.0.0.1:3000"});
    const page=await context.newPage();
    for (const route of ["/","/en"]) {
      await page.goto(route);
      await expect(page.locator(".stat-number")).toHaveText(["220+","120+","12","8+"]);
      await expect(page.locator(".home-about .brand-sculpture")).toBeAttached();
      await expect(page.locator(".practice-spread img")).toHaveCount(0);
    }
    await context.close();
  }
});

test("emblem rotates when visible and counters settle at confirmed values", async ({page}) => {
  await page.goto("/");
  await page.locator(".home-about .brand-sculpture").scrollIntoViewIfNeeded();
  const model=page.locator(".home-about .sculpture-model");
  await expect(model).toHaveCSS("animation-play-state","running");
  const transform=await model.evaluate(el=>getComputedStyle(el).transform);
  await expect.poll(()=>model.evaluate(el=>getComputedStyle(el).transform)).not.toBe(transform);
  await page.locator(".achievement-list").scrollIntoViewIfNeeded();
  await expect(page.locator(".stat-number")).toHaveText(["220+","120+","12","8+"]);
});
