"use client";
import Image from "next/image";
import BrandSculpture from "./BrandSculpture";
import { useEffect, useRef, useState } from "react";
import { content, homepage, type Locale } from "@/lib/content";
import { localHref, otherLocale, type PageRoute } from "@/lib/routes";
import { pageContent } from "@/lib/site-content";
import { preserveLocalePosition } from "@/lib/navigation";

export default function Header({locale, route = ""}: {locale: Locale; route?: PageRoute}) {
  const t = content[locale], h = homepage[locale], p = pageContent[locale];
  const switchHref = localHref(otherLocale(locale),route);
  const [open, setOpen] = useState(false);
  const [overHero, setOverHero] = useState(route === "");
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const links: { route: PageRoute; label: string }[] = [
    {route:"",label:t.home}, {route:"about",label:t.about},
    {route:"practice-areas",label:locale === "ar" ? "خدماتنا" : "Services"},
    {route:"team",label:h.team}, {route:"contact",label:t.contact},
  ];
  const current = (target: PageRoute) => route === target ? "page" as const : target === "practice-areas" && route.startsWith("practice-areas/") ? "location" as const : undefined;

  useEffect(() => {
    const update = () => {
      const hero = document.querySelector(".cinematic-hero");
      setOverHero(Boolean(hero && hero.getBoundingClientRect().bottom > (document.querySelector(".header")?.getBoundingClientRect().height ?? 90) && window.scrollY < 40));
    };
    update();
    window.addEventListener("scroll", update, {passive: true});
    window.addEventListener("resize", update);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, []);
  useEffect(() => {
    const el = dialog.current;
    if (!open || !el) return;
    el.showModal();
    const button = trigger.current;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = old;
      if (el.open) el.close();
      if (button?.offsetWidth) button.focus({preventScroll:true});
    };
  }, [open]);
  return <>
    <header className={`header${overHero ? " header-over-hero" : ""}`}>
      <a className="brand" href={t.homeHref} aria-label={t.name}><Image src={locale === "ar" ? "/images/logo.png" : "/images/logo-en.png"} alt={t.name} width={240} height={locale === "ar" ? 77 : 86} priority/></a>
      <nav className="desktop-nav" aria-label={h.navigation}>{links.map(link => <a key={link.route} href={localHref(locale,link.route)} aria-current={current(link.route)}>{link.label}</a>)}</nav>
      <div className="header-actions">
        <a className="language" href={switchHref} onClick={route === "" ? preserveLocalePosition : undefined} lang={otherLocale(locale)}>{t.switchLabel}</a>
        <a className="contact-action" href={localHref(locale,"contact")}>{p.consult}<span aria-hidden="true">↗</span></a>
        <button ref={trigger} className="menu-trigger" aria-haspopup="dialog" aria-expanded={open} aria-controls="navigation-dialog" onClick={() => setOpen(true)}><span>{t.menu}</span><i aria-hidden="true"><b/><b/></i></button>
      </div>
    </header>
    <dialog ref={dialog} id="navigation-dialog" className="navigation-dialog" aria-label={t.menu} onCancel={event => {event.preventDefault(); setOpen(false);}}>
      <div className="menu-top"><Image src={locale === "ar" ? "/images/logo.png" : "/images/logo-en.png"} alt={t.name} width={240} height={locale === "ar" ? 77 : 86}/><button className="menu-trigger" onClick={() => setOpen(false)}>{t.close}<span aria-hidden="true">×</span></button></div>
      <div className="menu-content">
        <nav aria-label={t.menu}>{links.map(link => <a key={link.route} href={localHref(locale,link.route)} aria-current={current(link.route)} onClick={() => setOpen(false)}>{link.label}<span aria-hidden="true">↗</span></a>)}<a className="menu-language" lang={otherLocale(locale)} href={switchHref} onClick={route === "" ? preserveLocalePosition : undefined}>{t.switchLabel}</a></nav>
        <figure><BrandSculpture/><figcaption>{t.location}</figcaption></figure>
      </div>
    </dialog>
  </>;
}
