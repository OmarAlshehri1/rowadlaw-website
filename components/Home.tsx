import Image from "next/image";
import { content, homepage, phones, phoneLabels, type Locale } from "@/lib/content";
import Header from "./Header";
import Hero from "./Hero";
import EditorialMotion from "./EditorialMotion";
import Services from "./Services";
import Footer from "./Footer";
import { localHref } from "@/lib/routes";
import { pageContent } from "@/lib/site-content";

export default function Home({locale}: {locale: Locale}) {
  const t = content[locale], h = homepage[locale], p=pageContent[locale];
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <Header locale={locale} />
    <main id="main" tabIndex={-1}>
      <Hero locale={locale} />
      <section className="editorial" id="about" data-theme="light" aria-labelledby="about-heading">
        <EditorialMotion />
        <div className="editorial-label"><span className="gold-rule" />{t.about}</div>
        <div className="editorial-grid">
          <div className="editorial-copy">
            <h2 id="about-heading" data-reveal>{t.statement}</h2>
            <p data-reveal>{t.body}</p>
            <a className="text-link" href={localHref(locale,"about")}>{t.more}<span aria-hidden="true">↗</span></a>
          </div>
          <figure className="office-photo" data-reveal>
            <Image src="/images/office.webp" alt={t.officeAlt} fill sizes="(max-width: 768px) 90vw, 38vw" />
          </figure>
        </div>
        <div className="firm-information" id="firm-information">
          <Image src="/images/emblem.png" width={58} height={58} alt="" />
          <p>{t.info}</p>
        </div>
      </section>
      <Services locale={locale}/>
      <section id="approach" data-theme="light" className="approach-section" aria-labelledby="approach-heading">
        <div className="section-label"><span className="gold-rule"/>{h.approach}</div>
        <div className="approach-grid">
          <div><h2 id="approach-heading" className="display-heading" data-reveal>{h.approachHeading}</h2><p className="section-lead">{h.approachIntro}</p></div>
          <ol className="approach-steps">{h.steps.map(([title,description])=><li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol>
        </div>
        <div className="values-line">{h.values}</div>
      </section>
      <section id="team" data-theme="dark" className="team-section" aria-labelledby="team-heading">
        <div className="section-label"><span className="gold-rule"/>{h.team}</div>
        <div className="team-top"><h2 id="team-heading" className="display-heading" data-reveal>{h.teamHeading}</h2><p>{h.teamIntro}</p></div>
        <div className="team-grid">
          <figure className="chairman-photo" data-reveal><Image src="/images/chairman.webp" alt="شاهر صالح القرشي" lang="ar" fill sizes="(max-width: 768px) 90vw, 42vw"/><figcaption lang="ar" dir="rtl">شاهر صالح القرشي</figcaption></figure>
          <div className="team-roster">
            <div className="featured-person"><h3 lang="ar" dir="rtl">شاهر صالح القرشي</h3><p>{h.chair}</p></div>
            <div className="team-person"><h3 lang="ar" dir="rtl">سعد بن ساعد الذويبي</h3><p>{h.partner}</p></div>
            <div className="team-person"><h3 lang="ar" dir="rtl">فارس عبيد الله الغشمري</h3><p>{h.partner}</p></div>
            <a className="team-full-link" href={localHref(locale,"team")}>{p.fullTeam} ↗</a>
          </div>
        </div>
      </section>
      <section id="contact" data-theme="light" className="consult-section" aria-labelledby="contact-heading">
        <div className="section-label"><span className="gold-rule"/>{t.contact}</div>
        <div className="consult-grid">
          <div><h2 id="contact-heading" className="display-heading" data-reveal>{h.consult}</h2><p className="section-lead">{h.consultBody}</p><p className="consult-address">{h.office} · {t.address}</p><a className="solid-cta" href={localHref(locale,"contact")}>{p.consult} ↗</a></div>
          <div className="consult-links">{phones.map((phone,i)=><div className="contact-row" key={phone}><a href={`tel:+${phone}`}><small>{h.call}</small><span dir="ltr">{phoneLabels[i]}</span></a><a className="whatsapp-link" href={`https://wa.me/${phone}`} aria-label={`${h.whatsapp} ${phoneLabels[i]}`} rel="noopener noreferrer">{h.whatsapp} ↗</a></div>)}</div>
        </div>
      </section>
    </main>
    <Footer locale={locale}/>
  </>;
}
