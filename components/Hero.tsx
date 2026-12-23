"use client";
import { getImageProps } from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { content, type Locale } from "@/lib/content";
import { pageContent } from "@/lib/site-content";
import { localHref } from "@/lib/routes";
import { consumeLocalePosition } from "@/lib/navigation";

export default function Hero({ locale }: { locale: Locale }) {
  const t = content[locale], p = pageContent[locale];
  const hero = useRef<HTMLElement>(null);
  const pendingRestore = useRef<string | null | undefined>(undefined);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = hero.current;
    if (!section) return;
    if (pendingRestore.current === undefined) pendingRestore.current = consumeLocalePosition();
    const restore = pendingRestore.current;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const image = section.querySelector<HTMLElement>(".cinematic-photo");
      const copy = section.querySelector<HTMLElement>(".cinematic-copy");
      const trigger = { trigger: section, start: "top top", end: "bottom top", scrub: 0.45, invalidateOnRefresh: true };
      gsap.to(image, { yPercent: 7, scale: 1.06, ease: "none", scrollTrigger: trigger });
      gsap.to(copy, { y: -18, ease: "none", scrollTrigger: trigger });
    });
    const restoreFrame = restore === null ? 0 : requestAnimationFrame(() => {
      pendingRestore.current = null;
      const progress = Number(restore);
      if (Number.isFinite(progress) && progress >= 0 && progress <= 1) {
        window.scrollTo(0, progress * section.offsetHeight);
      } else {
        document.getElementById(restore)?.scrollIntoView();
      }
      ScrollTrigger.refresh();
    });
    return () => { cancelAnimationFrame(restoreFrame); mm.revert(); };
  }, [locale]);

  const common = { alt: "", fill: true, sizes: "100vw", fetchPriority: "high" as const };
  const desktop = getImageProps({ ...common, src: "/images/hero-ar.webp" }).props;
  return <section ref={hero} className="cinematic-hero" data-theme="dark" aria-labelledby="hero-heading">
    <div className="cinematic-photo" aria-hidden="true"><picture><img {...desktop} loading="eager" alt=""/></picture></div>
    <div className="cinematic-overlay" aria-hidden="true"/>
    <div className="cinematic-copy">
      <p className="cinematic-kicker"><span className="gold-rule"/>{t.introduction}</p>
      <h1 id="hero-heading">{[t.heading[0], t.heading.slice(1).join(" ")].map((line,i) => <span className="headline-mask" key={line}><span className={i === 1 ? "headline-line accent-line" : "headline-line"}>{line}</span></span>)}</h1>
      <a className="solid-cta cinematic-cta" href={localHref(locale,"contact")}>{p.consult}<span aria-hidden="true">↗</span></a>
    </div>
    <div className="cinematic-bottom"><span>{t.location}</span><a href="#about">{t.scroll}<span className="down-arrow" aria-hidden="true">↓</span></a></div>
  </section>;
}
