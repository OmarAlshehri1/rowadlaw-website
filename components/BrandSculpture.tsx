"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

export default function BrandSculpture() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.visible = String(entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div className="brand-sculpture" ref={ref} aria-hidden="true">
    <Image className="sculpture-static" src="/images/emblem-gold.svg" width={640} height={640} alt=""/>
    <div className="sculpture-model">
      {Array.from({length: 25}, (_, index) => <span key={index} className={index === 24 ? "sculpture-face" : "sculpture-edge"} style={{transform: `translateZ(${(index - 12) * .75}px)`}}/>)}
    </div>
  </div>;
}
