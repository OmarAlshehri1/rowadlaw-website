import type { MetadataRoute } from "next";
import { indexable } from "@/lib/metadata";
import { siteOrigin } from "@/lib/routes";
export default function robots(): MetadataRoute.Robots {
 return {rules:{userAgent:"*",...(indexable?{allow:"/"}:{disallow:"/"})},...(indexable?{sitemap:siteOrigin+"/sitemap.xml"}:{})};
}
