import type { Metadata } from "next";
import { content, homepage, type Locale } from "./content";
import { findPractice, localHref, pageLabel, siteOrigin, type MainPage, type PageRoute } from "./routes";
import { pageContent, practiceDetails } from "./site-content";

import { mayIndex } from "./config";

export const indexable = mayIndex();
export function routeMetadata(locale: Locale, route: PageRoute): Metadata {
  const t=content[locale], h=homepage[locale], p=pageContent[locale];
  const practice = route.startsWith("practice-areas/") ? findPractice(route.split("/")[1]) : undefined;
  const titles = {about:p.aboutIntro,"practice-areas":p.practicesIntro,team:p.teamIntro,contact:p.contactIntro,"privacy-policy":locale==="ar"?"سياسة الخصوصية المنشورة، بما يشمل جمع البيانات واستخدامها وحقوق العملاء.":"The published privacy policy in English translation, information handling and client data rights.","terms-and-conditions":locale==="ar"?"الشروط المنشورة المتعلقة بالخدمات القانونية والتزامات العملاء والسرية والاختصاص.":"The published service terms in English translation, client obligations, confidentiality and jurisdiction."};
  const label = practice ? practice[locale][0] : route ? pageLabel(locale,route as MainPage) : t.name;
  const description = practice ? practiceDetails[practice.id][locale].intro : route ? titles[route as MainPage] : h.servicesIntro;
  const canonical=siteOrigin+localHref(locale,route);
  return {
    title: route ? `${label} | ${t.name}` : `${t.name} | ${t.location}`,
    description, robots:{index:indexable,follow:indexable},
    alternates:{canonical,languages:{"ar-SA":siteOrigin+localHref("ar",route),en:siteOrigin+localHref("en",route),"x-default":siteOrigin+localHref("ar",route)}},
    twitter:{card:"summary_large_image",title:label,description,images:[siteOrigin+"/images/social-share.jpg"]},
    openGraph:{title:label,description,url:canonical,siteName:t.name,locale:locale==="ar"?"ar_SA":"en_US",type:"website",images:[{url:siteOrigin+"/images/social-share.jpg",width:1200,height:630,alt:t.name}]},
  };
}
