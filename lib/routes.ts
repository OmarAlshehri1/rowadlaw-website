import { content, homepage, practices, type Locale } from "./content";

export const practiceSlugs = {
  litigation: "litigation", companies: "company-formation", arbitration: "arbitration",
  contracts: "contracts", "real-estate": "real-estate", family: "personal-status",
  tax: "zakat-tax", finance: "banking-finance", ip: "intellectual-property",
  employment: "employment", government: "government-contracts", debt: "debt-recovery",
} as const;
export type PracticeId = keyof typeof practiceSlugs;
export const mainPages = ["about","practice-areas","team","contact","privacy-policy","terms-and-conditions"] as const;
export type MainPage = typeof mainPages[number];
export type PageRoute = "" | MainPage | `practice-areas/${string}`;
export const routes: PageRoute[] = ["", ...mainPages, ...practices.map(p => `practice-areas/${practiceSlugs[p.id]}` as const)];
export { siteOrigin } from "./config";
export function localHref(locale: Locale, route: PageRoute = "") {
  const prefix = locale === "en" ? "/en" : "";
  return route ? `${prefix}/${route}` : prefix || "/";
}
export function practiceHref(locale: Locale, id: PracticeId) {
  return localHref(locale, `practice-areas/${practiceSlugs[id]}`);
}
export function pageLabel(locale: Locale, route: MainPage) {
  const t = content[locale], h = homepage[locale];
  return {about:t.about,"practice-areas":h.services,team:h.team,contact:t.contact,"privacy-policy":h.privacy,"terms-and-conditions":h.terms}[route];
}
export function findPractice(slug: string) { return practices.find(p => practiceSlugs[p.id] === slug); }
export function isRoute(route: string): route is PageRoute { return routes.includes(route as PageRoute); }
export function otherLocale(locale: Locale): Locale { return locale === "ar" ? "en" : "ar"; }
export const mapHref = "https://www.google.com/maps/place/شركة+رواد+النجاح+للمحاماة+والاستشارات+القانونية/@21.2852486,40.4135579,17z/data=!4m2!3m1!1s0x15e989adbf1cd675:0xee2b8c3e27337dea";
