"use client";
import { useState } from "react";
import { localHref, practiceHref } from "@/lib/routes";
import { pageContent } from "@/lib/site-content";
import { homepage, practices, type Locale } from "@/lib/content";

export default function Services({locale}: {locale: Locale}) {
  const t = homepage[locale];
  const [expanded, setExpanded] = useState(false);
  return <section id="services" className="services-section" data-theme="dark" aria-labelledby="services-heading">
    <div className="section-intro">
      <div className="section-label"><span className="gold-rule"/>{t.services}</div>
      <h2 id="services-heading" className="display-heading" data-reveal>{t.servicesHeading}</h2>
      <p>{t.servicesIntro}</p>
    </div>
    <div className="services-list" id="practice-list">
      {practices.slice(0, expanded ? practices.length : 6).map(service => <details className="practice-row" key={service.id} id={service.id}>
        <summary><span>{service[locale][0]}</span><span className="practice-plus" aria-hidden="true">+</span></summary>
        <p>{service[locale][1]} <a className="practice-detail-link" href={practiceHref(locale,service.id)}>{pageContent[locale].details} ↗</a></p>
      </details>)}
    </div>
    <button className="services-toggle" aria-expanded={expanded} aria-controls="practice-list" onClick={() => setExpanded(!expanded)}>{expanded ? t.hideServices : t.allServices}<span aria-hidden="true">{expanded ? "−" : "↗"}</span></button><a className="services-index-link" href={localHref(locale,"practice-areas")}>{pageContent[locale].back} ↗</a>
  </section>;
}
