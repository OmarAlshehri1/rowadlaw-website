import { test, expect } from "@playwright/test";
import { mayIndex } from "../lib/config";
import { localHref, routes } from "../lib/routes";

test("indexing is production-only and opt-in", () => {
  expect(mayIndex({NODE_ENV:"development",ROWAD_ALLOW_INDEXING:"true"})).toBe(false);
  expect(mayIndex({NODE_ENV:"production",VERCEL_ENV:"preview",ROWAD_ALLOW_INDEXING:"true"})).toBe(false);
  expect(mayIndex({NODE_ENV:"production",ROWAD_ALLOW_INDEXING:"true"})).toBe(false);
  expect(mayIndex({NODE_ENV:"production",VERCEL_ENV:"development",ROWAD_ALLOW_INDEXING:"true"})).toBe(false);
  expect(mayIndex({NODE_ENV:"production",VERCEL_ENV:"production"})).toBe(false);
  expect(mayIndex({NODE_ENV:"production",VERCEL_ENV:"production",ROWAD_ALLOW_INDEXING:"true"})).toBe(true);
});

test("security headers, direct redirects and branded locale errors", async ({ request, page }) => {
  for (const locale of ["ar","en"] as const) {
    for (const route of routes) {
      const response = await request.get(localHref(locale,route));
      const headers = response.headers();
      expect(response.status()).toBe(200);
      expect(headers["x-frame-options"]).toBe("DENY");
      expect(headers["x-content-type-options"]).toBe("nosniff");
      expect(headers["x-powered-by"]).toBeUndefined();
      expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
      expect(headers["permissions-policy"]).toContain("camera=()");
      expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
      expect(headers["x-robots-tag"]).toContain("noindex");
      if(process.env.PLAYWRIGHT_EXPECT_INDEXING === "true") {
        const canonical = await request.get(localHref(locale,route), {headers:{Host:"rowadlaw.sa"}});
        expect(canonical.headers()["x-robots-tag"]).toBeUndefined();
      }
      if(process.env.PLAYWRIGHT_BASE_URL) {
        expect(headers["strict-transport-security"]).toContain("max-age=");
        expect(headers["content-security-policy"]).not.toContain("'unsafe-eval'");
      }
    }
    const unknown=await page.goto(localHref(locale,"about")+"/not-a-route");
    expect(unknown?.status()).toBe(404);
    await expect(page.locator("html")).toHaveAttribute("lang",locale);
    await expect(page.locator("h1")).toHaveText(locale==="ar"?"الصفحة غير موجودة":"Page not found");
    await expect(page.locator(`main a[href="${localHref(locale,"practice-areas")}"]`)).toBeVisible();
  }
  const redirect=await request.get("/about-us/?next=https%3A%2F%2Fexample.invalid",{maxRedirects:0});
  expect(redirect.status()).toBe(308);
  expect(redirect.headers().location).toMatch(/^\/team(?:\?|$)/);
  for (const asset of ["/favicon.ico","/icon.png","/apple-icon.png","/images/social-share.jpg"]) {
    expect((await request.get(asset)).status()).toBe(200);
  }
});

test("local policy documents and no same-domain policy-source loops", async ({page}) => {
  for(const locale of ["ar","en"] as const) {
    for(const [route,sections] of [["privacy-policy",7],["terms-and-conditions",9]] as const) {
      await page.goto(localHref(locale,route));
      await expect(page.locator(".policy-body article")).toHaveCount(sections);
      await expect(page.locator(".policy-body a[href*='rowadlaw.sa']")).toHaveCount(0);
    }
  }
});

test("image optimizer rejects remote and non-image sources", async ({request})=>{
  for(const src of ["https://example.invalid/image.png","/privacy-policy"]){
    const response=await request.get(`/_next/image?url=${encodeURIComponent(src)}&w=640&q=75`);
    expect(response.status()).toBe(400);
  }
});

test("production CSP blocks injected inline event attributes",async({page})=>{
  await page.goto("/en");
  const blocked=await page.evaluate(()=>{
    const button=document.createElement("button");
    button.setAttribute("onclick","document.documentElement.dataset.unexpected='executed'");
    document.body.appendChild(button);
    button.click();
    button.remove();
    return document.documentElement.dataset.unexpected===undefined;
  });
  expect(blocked).toBe(true);
});
