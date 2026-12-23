"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { achievements, firmProfile } from "@/lib/home-content";
import type { Locale } from "@/lib/content";

export default function Achievements({ locale }: { locale: Locale }) {
  const section = useRef<HTMLElement>(null);
  const labels = firmProfile[locale];
  const format = new Intl.NumberFormat("en-US");

  useEffect(() => {
    if (!section.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const elements = section.current?.querySelectorAll<HTMLElement>("[data-counter-value]");
      elements?.forEach(element => {
        const value = Number(element.dataset.counterValue);
        const count = { value: 0 };
        const formatter = new Intl.NumberFormat("en-US");
        gsap.to(count, {
          value, duration: 1.25, ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 90%", once: true },
          onUpdate: () => { element.textContent = formatter.format(Math.round(count.value)); },
        });
      });
      gsap.from(section.current?.querySelectorAll(".achievement") ?? [], {y: 18, duration: .75, stagger: .09, ease:"power2.out", scrollTrigger:{trigger:section.current,start:"top 85%",once:true}});
      return () => elements?.forEach(element => { element.textContent = element.dataset.counterValue ?? ""; });
    });
    return () => mm.revert();
  }, [locale]);

  const icons = [
    <><path d="M8 3h12v18H4V7z"/><path d="M8 3v5H4m4 7 3 3 6-6"/></>,
    <><path d="M12 20s-9-5-9-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 11-9 11Z"/><path d="m9 12 2 2 4-4"/></>,
    <><circle cx="12" cy="7" r="3"/><path d="M5 21v-3a7 7 0 0 1 14 0v3M4 9a2.5 2.5 0 0 0 0 5M20 9a2.5 2.5 0 0 1 0 5"/></>,
    <><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2M12 1v2"/></>,
  ];
  return <section ref={section} className="achievements-section" id="achievements" data-theme="light" aria-labelledby="achievements-heading">
    <div className="achievements-intro"><h2 id="achievements-heading">{labels.statsTitle}</h2></div>
    <dl className="achievement-list">
      {achievements.map((item,index) => <div className="achievement" key={item.id}>
        <dt>{item[locale]}</dt>
        <dd><svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[index]}</svg>
          <span className="sr-only">{format.format(item.value)}{item.suffix}</span>
          <span aria-hidden="true" className="stat-number" dir="ltr"><span data-counter-value={item.value}>{format.format(item.value)}</span>{item.suffix}</span>
        </dd>
      </div>)}
    </dl>
  </section>;
}
