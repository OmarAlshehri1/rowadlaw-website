"use client";
import Image from "next/image";
import { content, homepage, phones, phoneLabels, social, type Locale } from "@/lib/content";
import { localHref, otherLocale, practiceHref, type PageRoute } from "@/lib/routes";
import { preserveLocalePosition } from "@/lib/navigation";
import { firmProfile } from "@/lib/home-content";

export default function Footer({locale, route = ""}: {locale: Locale; route?: PageRoute}) {
  const t = content[locale], h = homepage[locale], profile = firmProfile[locale];
  return <footer id="footer" data-theme="dark" className="site-footer">
    <div className="footer-grid">
      <div className="footer-brand">
        <a href={t.homeHref}><Image src={locale === "ar" ? "/images/logo.png" : "/images/logo-en.png"} width={280} height={locale === "ar" ? 90 : 100} alt={t.name}/></a>
        <p className="footer-statement">{profile.footerStatement}</p><p>{t.address}<br/>{t.location}</p>
        <a className="footer-language" lang={otherLocale(locale)} href={localHref(otherLocale(locale),route)} onClick={route === "" ? preserveLocalePosition : undefined}>{t.switchLabel} ↗</a>
      </div>
      <nav aria-label={h.navigation}><h3>{h.navigation}</h3><a href={localHref(locale,"")}>{t.home}</a><a href={localHref(locale,"about")}>{t.about}</a><a href={localHref(locale,"practice-areas")}>{h.services}</a><a href={localHref(locale,"about")+"#approach"}>{h.approach}</a><a href={localHref(locale,"team")}>{h.team}</a><a href={localHref(locale,"contact")}>{t.contact}</a></nav>
      <nav aria-label={h.services}><h3>{h.services}</h3><a href={practiceHref(locale,"litigation")}>{locale === "ar" ? "التقاضي" : "Litigation"}</a><a href={practiceHref(locale,"companies")}>{locale === "ar" ? "تأسيس الشركات" : "Company formation"}</a><a href={practiceHref(locale,"arbitration")}>{locale === "ar" ? "التحكيم" : "Arbitration"}</a><a href={practiceHref(locale,"contracts")}>{locale === "ar" ? "العقود والاتفاقيات" : "Contracts"}</a><a href={localHref(locale,"practice-areas")}>{h.allServices} ↗</a></nav>
      <div className="footer-contact"><h3>{t.contact}</h3>{phones.map((phone,i)=><a key={phone} href={`tel:+${phone}`} dir="ltr">{phoneLabels[i]}</a>)}<h3>{h.follow}</h3><div className="social-links">{social.map(([name,url])=><a key={name} href={url} rel="noopener noreferrer">{name} ↗</a>)}</div></div>
    </div>
    <div className="footer-bottom"><span>© 2025 {h.copyright}. {profile.rights}</span><span className="design-credit">{profile.designCredit} <a href="https://velonweb.com/" rel="noopener noreferrer">VelonWeb</a></span><nav aria-label={h.legal}><a href={localHref(locale,"privacy-policy")}>{h.privacy} ↗</a><a href={localHref(locale,"terms-and-conditions")}>{h.terms} ↗</a></nav></div>
  </footer>;
}
