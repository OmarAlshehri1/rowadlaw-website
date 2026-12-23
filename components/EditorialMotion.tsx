"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function EditorialMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-reveal], [data-line-reveal]").forEach(el => {
        gsap.from(el, {y: el.hasAttribute("data-line-reveal") ? 32 : 24, duration: 0.85, ease: "power2.out", scrollTrigger: {trigger: el, start: "top 92%", once: true}});
      });
      ScrollTrigger.batch(".practice-card", {
        start: "top 94%",
        once: true,
        onEnter: cards => gsap.from(cards, {y: 18, duration: .65, stagger: .075, ease: "power2.out", clearProps: "transform"}),
      });
    });
    return () => mm.revert();
  }, []);
  return null;
}
