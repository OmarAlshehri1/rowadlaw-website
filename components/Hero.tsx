"use client";
import { getImageProps } from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { content, type Locale } from "@/lib/content";
import { consumeLocalePosition } from "@/lib/navigation";

export default function Hero({locale}: {locale: Locale}) {
  const t = content[locale];
  const track = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = track.current;
    if (!section) return;
    const restore = consumeLocalePosition();
    const stage = section.querySelector<HTMLElement>(".hero-stage")!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const frame = section.querySelector<HTMLElement>(".hero-frame")!;
      const copy = section.querySelector<HTMLElement>(".hero-copy")!;
      const photo = section.querySelector<HTMLElement>(".hero-photo")!;
      const footer = section.querySelector<HTMLElement>(".hero-bottom")!;
      const timeline = gsap.timeline({scrollTrigger: {trigger: section, start: "top top", end: "bottom bottom", scrub: 0.25, invalidateOnRefresh: true}});
      timeline.to(copy, {scale: 0.89, y: -12, duration: 0.32, ease: "none"}, 0);
      timeline.to(copy, {opacity: 0, y: -38, duration: 0.23, ease: "power1.inOut"}, 0.23);
      timeline.to(footer, {autoAlpha: 0, duration: 0.25}, 0);
      timeline.fromTo(frame, {"--opening": 0}, {"--opening": 0.27, duration: 0.39, ease: "none"}, 0.02);
      timeline.to(frame, {"--opening": 1, duration: 0.49, ease: "none"}, 0.41);
      timeline.to(photo, {scale: 1, duration: 0.84, ease: "none"}, 0.06);
      timeline.to({}, {duration: 0.18});
      let range = section.offsetHeight - stage.offsetHeight;
      let resizeFrame = 0;
      const resize = () => {
        const progress = range > 0 ? window.scrollY / range : 0;
        cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(() => {
          range = section.offsetHeight - stage.offsetHeight;
          if (progress >= 0 && progress <= 1) window.scrollTo(0, progress * range);
          ScrollTrigger.refresh();
        });
      };
      window.addEventListener("resize", resize);
      return () => {
        timeline.kill();
        cancelAnimationFrame(resizeFrame);
        window.removeEventListener("resize", resize);
      };
    });
    let restoreFrame = 0;
    if (restore !== null) {
      restoreFrame = requestAnimationFrame(() => {
        if (Number.isNaN(Number(restore))) document.getElementById(restore)?.scrollIntoView();
        else if (Number(restore) >= 0 && Number(restore) <= 1) window.scrollTo(0, Number(restore) * Math.max(0, section.offsetHeight - stage.offsetHeight));
        ScrollTrigger.refresh();
      });
    }
    return () => {
      cancelAnimationFrame(restoreFrame);
      mm.revert();
    };
  }, [locale]);
  const common = {alt: t.photoAlt, fill: true, sizes: "100vw", fetchPriority: "high" as const};
  const desktop = getImageProps({...common, src: locale === "ar" ? "/images/hero-ar.webp" : "/images/hero-en.webp"}).props;
  const mobile = getImageProps({...common, src: "/images/hero-ar-mobile.webp", sizes: "(max-width: 768px) 100vw, 768px"}).props;
  return <section ref={track} className="hero-track" aria-labelledby="hero-heading">
    <div className="hero-stage">
      <div className="hero-frame">
        <div className="hero-photo"><picture>
          {locale === "ar" && <source media="(max-width: 768px)" srcSet={mobile.srcSet} sizes={mobile.sizes}/>}
          {/* The optimized picture source provides art direction across breakpoints. */}
          <img {...desktop} loading="eager" alt={locale === "ar" ? "ميزان العدالة الذهبي في مشهد قانوني" : t.photoAlt}/>
        </picture></div>
      </div>
      <div className="hero-copy">
        <p className="hero-kicker"><span className="gold-rule"/>{t.introduction}</p>
        <h1 id="hero-heading">{t.heading.map((line,i) => <span className={i === 2 ? "accent-line" : ""} key={line}>{line}</span>)}</h1>
      </div>
      <div className="hero-bottom"><span>{t.location}</span><a href="#about">{t.scroll}<span className="down-arrow" aria-hidden="true">↓</span></a></div>
    </div>
  </section>;
}
