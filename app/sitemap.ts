import type { MetadataRoute } from "next";
import { localHref, routes, siteOrigin } from "@/lib/routes";
export default function sitemap(): MetadataRoute.Sitemap {
 return routes.flatMap(route=>(["ar","en"] as const).map(locale=>({url:siteOrigin+localHref(locale,route),alternates:{languages:{"ar-SA":siteOrigin+localHref("ar",route),en:siteOrigin+localHref("en",route),"x-default":siteOrigin+localHref("ar",route)}}})));
}
