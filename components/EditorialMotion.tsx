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
      gsap.utils.toArray<HTMLElement>(".office-photo img, .about-method-image img, .service-image img").forEach(img => {
        gsap.fromTo(img,{scale:1.035},{scale:1,scrollTrigger:{trigger:img.parentElement,start:"top bottom",end:"bottom top",scrub:.5}});
      });
    });
    return () => mm.revert();
  }, []);
  return null;
}
