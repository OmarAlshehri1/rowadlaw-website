import { content, type Locale } from "@/lib/content";
import { localHref, siteOrigin } from "@/lib/routes";
export default function OrganizationSchema({locale}:{locale:Locale}) {
 const data={"@context":"https://schema.org","@type":"LegalService","@id":siteOrigin+"/#firm",name:content[locale].name,url:siteOrigin+localHref(locale),logo:siteOrigin+"/images/logo.png",telephone:["+966544666106","+966533672365"],address:{"@type":"PostalAddress",streetAddress:locale==="ar"?"شارع شبرا":"Shubra Street",addressLocality:locale==="ar"?"الطائف":"Taif",addressCountry:"SA"}};
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replaceAll("<","\\u003c")}}/>;
}
