"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { content, homepage, type Locale } from "@/lib/content";

import { localHref, otherLocale, type PageRoute } from "@/lib/routes";
import { pageContent } from "@/lib/site-content";
import { preserveLocalePosition } from "@/lib/navigation";

export default function Header({locale, route = ""}: {locale: Locale; route?: PageRoute}) {
  const t = content[locale], h = homepage[locale], p=pageContent[locale];
  const switchHref=localHref(otherLocale(locale),route);
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-theme]"));
      const current = sections.findLast(section => section.getBoundingClientRect().top <= (document.querySelector(".header")?.getBoundingClientRect().height ?? 104) + 2);
      setLight(current?.dataset.theme === "light");
    };
    update();
    window.addEventListener("scroll", update, {passive: true});
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  useEffect(() => {
    const el = dialog.current;
    if (!open || !el) return;
    el.showModal();
    const button = trigger.current;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = old; if (el.open) el.close(); button?.focus({preventScroll: true}); };
  }, [open]);
  return <>
    <header className={"header" + (light ? " header-light" : "")}>
      <a className="brand" href={t.homeHref} aria-label={t.name}><Image className="brand-dark-logo" src={locale === "ar" ? "/images/logo.png" : "/images/logo-en.png"} alt={t.name} width={240} height={72} priority /><Image className="brand-light-logo" src="/images/emblem.png" unoptimized alt="" width={57} height={57} /></a>
      <div className="header-actions">
        <a className="language" href={switchHref} onClick={route === "" ? preserveLocalePosition : undefined} lang={locale === "ar" ? "en" : "ar"}>{t.switchLabel}</a>
        <a className="contact-action" href={localHref(locale,"contact")}>{p.consult}<span aria-hidden="true">↗</span></a>
        <button ref={trigger} className="menu-trigger" aria-haspopup="dialog" aria-expanded={open} aria-controls="navigation-dialog" onClick={() => setOpen(true)}><span>{t.menu}</span><i aria-hidden="true"><b/><b/></i></button>
      </div>
    </header>
    <dialog ref={dialog} id="navigation-dialog" className="navigation-dialog" aria-label={t.menu} onCancel={event => {event.preventDefault(); setOpen(false);}}>
      <div className="menu-top"><Image src={locale === "ar" ? "/images/logo.png" : "/images/logo-en.png"} alt={t.name} width={240} height={72}/><button className="menu-trigger" onClick={() => setOpen(false)}>{t.close}<span aria-hidden="true">×</span></button></div>
      <div className="menu-content">
        <nav aria-label={t.menu}>
          <a href={localHref(locale)} onClick={() => setOpen(false)}>{t.home}<span aria-hidden="true">↗</span></a>
          <a href={localHref(locale,"about")} onClick={() => setOpen(false)}>{t.about}<span aria-hidden="true">↗</span></a>
          <a href={localHref(locale,"practice-areas")} onClick={() => setOpen(false)}>{h.services}<span aria-hidden="true">↗</span></a>
          <a href={localHref(locale,"team")} onClick={() => setOpen(false)}>{h.team}<span aria-hidden="true">↗</span></a>
          <a href={localHref(locale,"contact")} onClick={() => setOpen(false)}>{t.contact}<span aria-hidden="true">↗</span></a>
          <a className="menu-language" lang={otherLocale(locale)} href={switchHref} onClick={route === "" ? preserveLocalePosition : undefined}>{t.switchLabel}</a>
        </nav>
        <figure><Image src="/images/office.webp" alt={t.officeAlt} fill sizes="50vw"/><figcaption>{t.location}</figcaption></figure>
      </div>
    </dialog>
  </>;
}
