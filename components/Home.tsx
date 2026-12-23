import { content, homepage, phones, phoneLabels, social, type Locale } from "@/lib/content";
import { firmProfile } from "@/lib/home-content";
import { localHref, mapHref } from "@/lib/routes";
import { pageContent } from "@/lib/site-content";
import Header from "./Header";
import Hero from "./Hero";
import BrandSculpture from "./BrandSculpture";
import EditorialMotion from "./EditorialMotion";
import Achievements from "./Achievements";
import PracticeCategories from "./PracticeCategories";
import Process from "./Process";
import Testimonials from "./Testimonials";
import Footer from "./Footer";

export default function Home({locale}: {locale: Locale}) {
  const t = content[locale], h = homepage[locale], p = pageContent[locale], profile = firmProfile[locale];
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <Header locale={locale}/>
    <main id="main" tabIndex={-1}>
      <Hero locale={locale}/>
      <section className="home-about" id="about" data-theme="light" aria-labelledby="about-heading">
        <EditorialMotion/>
        <div className="home-about-copy">
          <p className="section-label"><span className="gold-rule"/>{profile.aboutLabel}</p>
          <h2 id="about-heading" className="display-heading" data-line-reveal>{t.statement}</h2>
          <p className="home-about-intro" data-reveal>{profile.introduction}</p>
          <a className="text-link" href={localHref(locale,"about")}>{t.more}<span aria-hidden="true">↗</span></a>
        </div>
        <BrandSculpture/>
      </section>
      <Achievements locale={locale}/>
      <section className="identity-section" id="identity" data-theme="light" aria-labelledby="identity-heading">
        <div className="identity-intro"><span className="gold-rule"/><h2 id="identity-heading" className="display-heading" data-line-reveal>{profile.identityTitle}</h2><p>{profile.identityIntro}</p></div>
        <div className="identity-content">{[profile.mission,profile.vision,profile.values].map(([heading,body]) => <article key={heading}><h3>{heading}</h3><p>{body}</p></article>)}</div>
      </section>
      <PracticeCategories locale={locale}/>
      <Process locale={locale}/>
      <Testimonials locale={locale}/>
      <section id="contact" data-theme="dark" className="home-contact" aria-labelledby="contact-heading">
        <div className="home-contact-heading"><p className="section-label"><span className="gold-rule"/>{t.contact}</p><h2 id="contact-heading" className="display-heading" data-line-reveal>{h.consult}</h2><p>{h.consultBody}</p><a className="solid-cta" href={localHref(locale,"contact")}>{p.consult}<span aria-hidden="true">↗</span></a></div>
        <div className="home-contact-details">
          <div className="home-contact-phones">{phones.map((phone,i) => <article key={phone}><a className="contact-phone" href={`tel:+${phone}`}><small>{h.call}</small><span dir="ltr">{phoneLabels[i]}</span></a><a className="whatsapp-link" href={`https://wa.me/${phone}`} aria-label={`${h.whatsapp} ${phoneLabels[i]}`} rel="noopener noreferrer">{h.whatsapp}<span aria-hidden="true">↗</span></a></article>)}</div>
          <div className="home-contact-location"><div><h3>{h.office}</h3><p>{t.address}<br/>{t.location}</p><a className="outline-cta" href={mapHref} rel="noopener noreferrer">{p.directions}<span aria-hidden="true">↗</span></a></div><div><h3>{h.follow}</h3><div className="home-contact-social">{social.map(([name,url]) => <a key={name} href={url} rel="noopener noreferrer">{name} <span aria-hidden="true">↗</span></a>)}</div></div></div>
        </div>
      </section>
    </main>
    <Footer locale={locale}/>
  </>;
}
