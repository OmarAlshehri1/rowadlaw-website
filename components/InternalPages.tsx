import Image from "next/image";
import { content, homepage, practices, phones, phoneLabels, social, type Locale } from "@/lib/content";
import { findPractice, localHref, mapHref, pageLabel, practiceHref, siteOrigin, type MainPage, type PageRoute } from "@/lib/routes";
import { pageContent, people, practiceDetails } from "@/lib/site-content";
import { policies } from "@/lib/policies";
import SiteFrame from "./SiteFrame";

function Breadcrumb({locale,route}: {locale:Locale;route:PageRoute}) {
  const isPractice=route.startsWith("practice-areas/");
  const practice=isPractice?findPractice(route.split("/")[1]):undefined;
  return <nav className="breadcrumb" aria-label={locale==="ar"?"مسار الصفحة":"Breadcrumb"}>
    <a href={localHref(locale)}>{content[locale].home}</a><span aria-hidden="true">/</span>
    {practice && <><a href={localHref(locale,"practice-areas")}>{homepage[locale].services}</a><span aria-hidden="true">/</span></>}
    <span aria-current="page">{practice?practice[locale][0]:pageLabel(locale,route as MainPage)}</span>
  </nav>;
}
function Intro({locale,route,title,description,theme="dark"}:{locale:Locale;route:PageRoute;title:string;description?:string;theme?:"dark"|"light"}) {
  return <section className={`page-intro page-intro-${theme}`} data-theme={theme}>
    <Breadcrumb locale={locale} route={route}/>
    <div className="page-intro-content"><h1 className="page-title" data-line-reveal>{title}</h1>{description&&<p>{description}</p>}</div>
  </section>;
}
function Consultation({locale}:{locale:Locale}) {
  const p=pageContent[locale], h=homepage[locale];
  return <section className="internal-consult" data-theme="dark"><div><span className="section-label"><span className="gold-rule"/>{content[locale].contact}</span><h2 className="display-heading" data-line-reveal>{h.consult}</h2></div><a className="solid-cta" href={localHref(locale,"contact")}>{p.consult}<span aria-hidden="true">↗</span></a></section>;
}
function About({locale}:{locale:Locale}) {
  const p=pageContent[locale], t=content[locale], h=homepage[locale];
  return <>
    <section className="about-opening" data-theme="dark"><Breadcrumb locale={locale} route="about"/><div className="about-opening-grid"><div><h1 className="page-title" data-line-reveal>{p.aboutTitle}</h1><p>{p.aboutIntro}</p></div><figure className="about-wide"><Image src="/images/hero-en.webp" alt={t.menuPhotoAlt} fill sizes="(max-width: 768px) 100vw, 55vw" priority/></figure></div></section>
    <section className="about-purpose" data-theme="light"><div className="section-label"><span className="gold-rule"/>{t.about}</div><h2 className="display-heading" data-line-reveal>{t.statement}</h2><div className="purpose-grid">{[[p.mission,p.missionText],[p.vision,p.visionText],[p.values,p.valuesText]].map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div></section>
    <section className="about-method" id="approach" data-theme="light"><figure className="about-method-image"><Image src="/images/office.webp" alt={t.officeAlt} fill sizes="(max-width: 768px) 100vw, 38vw"/></figure><div><h2 className="display-heading" data-line-reveal>{h.approachHeading}</h2><p className="section-lead">{h.approachIntro}</p><a className="text-link" href={localHref(locale,"practice-areas")}>{h.services} ↗</a><br/><a className="text-link" href={localHref(locale,"team")}>{p.fullTeam} ↗</a></div></section>
    <Consultation locale={locale}/>
  </>;
}
function Practices({locale}:{locale:Locale}) {
  const p=pageContent[locale], h=homepage[locale];
  return <>
    <Intro locale={locale} route="practice-areas" title={p.practicesTitle} description={p.practicesIntro}/>
    <section className="practice-index" data-theme="light" aria-labelledby="practice-index-heading"><h2 id="practice-index-heading" className="section-label">{h.allServices}</h2>
      {practices.map(service=><article className="practice-index-row" key={service.id}><h3><a href={practiceHref(locale,service.id)}>{service[locale][0]}</a></h3><p>{service[locale][1]}</p><a className="round-link" href={practiceHref(locale,service.id)} aria-label={`${p.details}: ${service[locale][0]}`}>↗</a></article>)}
    </section><Consultation locale={locale}/>
  </>;
}
function Practice({locale,slug}:{locale:Locale;slug:string}) {
  const service=findPractice(slug)!;const detail=practiceDetails[service.id], p=pageContent[locale];
  const office=["companies","finance","government"].includes(service.id);
  const legal=["litigation","arbitration","debt"].includes(service.id);
  const image=office?"/images/office.webp":legal?"/images/hero-ar-mobile.webp":service.id==="contracts"?"/images/hero-en.webp":null;
  return <>
    <section className="service-opening" data-theme="dark"><Breadcrumb locale={locale} route={`practice-areas/${slug}`}/><div className={`service-opening-grid${image?"":" service-opening-text"}`}><div><h1 className="page-title" data-line-reveal>{service[locale][0]}</h1><p>{detail[locale].intro}</p><a className="solid-cta" href={localHref(locale,"contact")}>{p.consult} ↗</a></div>{image && <figure className="service-image"><Image src={image} alt={office?content[locale].officeAlt:legal?locale==="ar"?"ميزان العدالة ومطرقة على مكتب":"Scales of justice and gavel on a desk":locale==="ar"?"مكتب يحمل شعار رواد النجاح":"Office with the Rowad Law emblem"} fill sizes="(max-width: 768px) 85vw, 32vw" priority/></figure>}</div></section>
    <section className="service-scope" data-theme="light"><h2 className="display-heading" data-line-reveal>{p.scope}</h2><ul>{detail[locale].scope.map(item=><li key={item}>{item}</li>)}</ul></section>
    <section className="related-services" data-theme="light"><h2>{p.related}</h2><div>{detail.related.map(id=>{const item=practices.find(v=>v.id===id)!;return <a href={practiceHref(locale,id)} key={id}>{item[locale][0]} <span aria-hidden="true">↗</span></a>})}</div><a className="text-link" href={localHref(locale,"practice-areas")}>{p.back} ↗</a></section><Consultation locale={locale}/>
  </>;
}
function Team({locale}:{locale:Locale}) {
  const p=pageContent[locale]; const roleIndex=locale==="ar"?1:2;
  return <>
    <Intro locale={locale} route="team" title={p.teamTitle} description={p.teamIntro}/>
    <section className="team-feature" data-theme="light"><figure><div className="team-feature-photo"><Image src="/images/chairman.webp" alt={people[0][0]} lang="ar" fill sizes="(max-width: 768px) 88vw, 32vw" loading="eager" fetchPriority="high"/></div><figcaption lang="ar" dir="rtl">{people[0][0]}</figcaption></figure><div><div className="section-label"><span className="gold-rule"/>{p.leadership}</div><h2 lang="ar" dir="rtl">{people[0][0]}</h2><p>{people[0][roleIndex]}</p><div className="partners">{people.slice(1,3).map(person=><article key={person[0]}><h3 lang="ar" dir="rtl">{person[0]}</h3><p>{person[roleIndex]}</p></article>)}</div></div></section>
    <section className="team-directory" data-theme="light"><h2 className="display-heading" data-line-reveal>{p.lawyers}</h2><div>{people.slice(3).map(person=><article key={person[0]}><h3 lang="ar" dir="rtl">{person[0]}</h3><p>{person[roleIndex]}</p></article>)}</div></section><Consultation locale={locale}/>
  </>;
}
function Contact({locale}:{locale:Locale}) {
  const p=pageContent[locale], h=homepage[locale], t=content[locale];
  return <>
    <section className="contact-opening" data-theme="light"><Breadcrumb locale={locale} route="contact"/>
      <div className="contact-opening-grid"><div><h1 className="page-title" data-line-reveal>{p.contactTitle}</h1><p>{p.contactIntro}</p></div>
        <div className="contact-directory-links"><h2>{p.consult}</h2>{phones.map((phone,i)=><article key={phone}><a href={`tel:+${phone}`}><small>{h.call}</small><span dir="ltr">{phoneLabels[i]}</span></a><a className="whatsapp-link" href={`https://wa.me/${phone}`} aria-label={`${h.whatsapp} ${phoneLabels[i]}`} rel="noopener noreferrer">{h.whatsapp} ↗</a></article>)}</div>
      </div>
    </section>
    <section className="contact-location" data-theme="dark"><figure><Image src="/images/hero-en.webp" alt={locale==="ar"?"مكتب يحمل شعار رواد النجاح":t.photoAlt} fill sizes="(max-width: 768px) 100vw, 60vw"/></figure><div><h2 className="display-heading">{h.office}</h2><p>{t.address}<br/>{t.location}</p><a className="solid-cta" href={mapHref} rel="noopener noreferrer">{p.directions} ↗</a><h3>{h.follow}</h3><div className="contact-social">{social.map(([name,url])=><a key={name} href={url} rel="noopener noreferrer">{name} ↗</a>)}</div></div></section>
  </>;
}
function Policy({locale,route}:{locale:Locale;route:keyof typeof policies}) {
  const p=pageContent[locale];
  return <><Intro locale={locale} route={route} title={pageLabel(locale,route)} description={p.policyIntro} theme="light"/><section className="policy-body" data-theme="light">{policies[route][locale].map(([title,body])=><article key={title}><h2>{title}</h2>{body.split("\n\n").map(paragraph=><p key={paragraph}>{paragraph}</p>)}</article>)}<a className="text-link" href={localHref(locale,"contact")}>{p.contactLink} ↗</a></section></>;
}
export default function InternalPage({locale,route}:{locale:Locale;route:PageRoute}) {
  let body:React.ReactNode;
  if(route==="about")body=<About locale={locale}/>;
  else if(route==="practice-areas")body=<Practices locale={locale}/>;
  else if(route==="team")body=<Team locale={locale}/>;
  else if(route==="contact")body=<Contact locale={locale}/>;
  else if(route==="privacy-policy"||route==="terms-and-conditions")body=<Policy locale={locale} route={route}/>;
  else body=<Practice locale={locale} slug={route.split("/")[1]}/>;
  const practice=route.startsWith("practice-areas/")?findPractice(route.split("/")[1]):undefined;
  const crumbs:{name:string;item:string}[]=[{name:content[locale].home,item:siteOrigin+localHref(locale)}];
  if(practice)crumbs.push({name:homepage[locale].services,item:siteOrigin+localHref(locale,"practice-areas")});
  crumbs.push({name:practice?practice[locale][0]:pageLabel(locale,route as MainPage),item:siteOrigin+localHref(locale,route)});
  const graph:object[]=[{"@type":"BreadcrumbList",itemListElement:crumbs.map((crumb,i)=>({"@type":"ListItem",position:i+1,...crumb}))}];
  if(practice)graph.push({"@type":"Service",name:practice[locale][0],description:practiceDetails[practice.id][locale].intro,provider:{"@id":siteOrigin+"/#firm"},url:siteOrigin+localHref(locale,route)});
  return <SiteFrame locale={locale} route={route}><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":graph}).replaceAll("<","\\u003c")}}/>{body}</SiteFrame>;
}
