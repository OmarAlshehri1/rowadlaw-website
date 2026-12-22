import { test, expect } from "@playwright/test";
import { routeMetadata } from "../lib/metadata";
import { localHref, routes, siteOrigin } from "../lib/routes";

for(const locale of ["ar","en"] as const) {
 for(const route of routes) {
  test(`${locale} route ${route || "home"}`,async({page})=>{
   const path=localHref(locale,route);
   const response=await page.goto(path);
   expect(response?.status()).toBe(200);
   await expect(page.locator("html")).toHaveAttribute("dir",locale==="ar"?"rtl":"ltr");
   await expect(page.locator("h1")).toHaveCount(1);
   await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href",siteOrigin+path);
   await expect(page.locator("link[hreflang='ar-SA']")).toHaveAttribute("href",siteOrigin+localHref("ar",route));
   await expect(page.locator("link[hreflang=en]")).toHaveAttribute("href",siteOrigin+localHref("en",route));
   await expect(page.locator("meta[name=robots]")).toHaveAttribute("content",/noindex/);
   await expect(page.locator("meta[property='og:title']")).toHaveAttribute("content",/.+/);
   await expect(page.locator("meta[name=description]")).toHaveAttribute("content",/.+/);
   const schema=await page.locator('script[type="application/ld+json"]').evaluateAll(nodes=>nodes.map(node=>JSON.parse(node.textContent??"{}")));
   expect(schema.some(data=>data["@type"]==="LegalService")).toBe(true);
   if(route)expect(schema.some(data=>data["@graph"]?.some((item:{"@type":string})=>item["@type"]==="BreadcrumbList"))).toBe(true);
   if(route.startsWith("practice-areas/"))expect(schema.some(data=>data["@graph"]?.some((item:{"@type":string})=>item["@type"]==="Service"))).toBe(true);
   const localLinks=await page.locator("a[href]").evaluateAll(links=>links.map(link=>link.getAttribute("href")!).filter(href=>href.startsWith("/")));
   const valid=new Set(routes.flatMap(route=>[localHref("ar",route),localHref("en",route)]));
   for(const link of localLinks)expect(valid.has(link.split("#")[0])).toBe(true);
   for(const [width,height] of [[1440,900],[768,1024],[390,844]]) {
    await page.setViewportSize({width,height});
    await page.waitForTimeout(150);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   }
   await expect(page.locator(".header .language")).toHaveAttribute("href",localHref(locale==="ar"?"en":"ar",route));
  });
 }
}
test("equivalent service navigation, legacy redirect and branded 404",async({page})=>{
 await page.goto("/practice-areas/litigation");
 await page.locator(".header .language").click();
 await expect(page).toHaveURL(/\/en\/practice-areas\/litigation$/);
 await page.locator(".header .menu-trigger").click();
 await expect(page.locator("dialog")).toBeVisible();
 await page.keyboard.press("Escape");
 await expect(page.locator("dialog")).not.toBeVisible();
 await page.goto("/about-us/");
 await expect(page).toHaveURL(/\/team$/);
 const invalid=await page.goto("/en/nonexistent");
 expect(invalid?.status()).toBe(404);
 await expect(page.locator("h1")).toBeVisible();
});
test("sitemap and robots",async({request})=>{
 const map=await request.get("/sitemap.xml");expect(map.status()).toBe(200);
 const xml=await map.text();for(const route of routes)for(const locale of ["ar","en"] as const)expect(xml).toContain(siteOrigin+localHref(locale,route));
 const robots=await request.get("/robots.txt");expect(await robots.text()).toContain("Disallow: /");
});
test("hero expands on this browser",async({page})=>{
 await page.goto("/");
 await page.waitForTimeout(900);
 const frame=page.locator(".hero-frame");
 const start=(await frame.boundingBox())!;
 await page.evaluate(()=>window.scrollTo(0,document.querySelector<HTMLElement>(".hero-track")!.offsetHeight-innerHeight));
 await page.waitForTimeout(700);
 expect((await frame.boundingBox())!.width).toBeGreaterThan(start.width);
 await page.evaluate(()=>window.scrollTo(0,0));await page.waitForTimeout(700);
 expect((await frame.boundingBox())!.width).toBeCloseTo(start.width,0);
});

test("unique titles and descriptions within each language",()=>{for(const locale of ["ar","en"] as const){const metadata=routes.map(route=>routeMetadata(locale,route));expect(new Set(metadata.map(item=>item.title)).size).toBe(routes.length);expect(new Set(metadata.map(item=>item.description)).size).toBe(routes.length);}});

test("published contact endpoints and complete team roster in both languages",async({page})=>{
 for(const locale of ["ar","en"] as const){
  await page.goto(localHref(locale,"team"));
  await expect(page.locator(".team-directory article")).toHaveCount(10);
  await expect(page.locator(".partners article")).toHaveCount(2);
  await expect(page.locator(".team-feature h2")).toHaveText("شاهر صالح القرشي");
  await expect(page.locator(".team-feature-photo img")).toHaveAttribute("loading","eager");
  await expect(page.locator(".team-feature-photo img")).toHaveAttribute("fetchpriority","high");
  await page.goto(localHref(locale,"contact"));
  for(const phone of ["966544666106","966533672365"]){
   await expect(page.locator(`main a[href="tel:+${phone}"]`)).toHaveCount(1);
   await expect(page.locator(`main a[href="https://wa.me/${phone}"]`)).toHaveCount(1);
   await expect(page.locator(`main a[href="https://wa.me/${phone}"]`)).toHaveAttribute("aria-label", /966/);
  }
  await expect(page.locator("main a[href*='google.com/maps']")).toHaveCount(1);
 }
});

test("legacy trailing-slash URLs redirect directly to canonical destinations",async({request})=>{
 for(const [source,destination] of [["/about-us/","/team"],["/en/about-us/","/en/team"],["/practice-areas/","/practice-areas"],["/contact/","/contact"],["/terms-and-conditions/","/terms-and-conditions"],["/privacy-policy/","/privacy-policy"]]){
  const response=await request.get(source,{maxRedirects:0});
  expect(response.status()).toBe(308);
  expect(response.headers()["location"]).toBe(destination);
 }
});
