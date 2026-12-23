import { approvedTestimonials, firmProfile } from "@/lib/home-content";
import type { Locale } from "@/lib/content";

export default function Testimonials({ locale }: { locale: Locale }) {
  if (approvedTestimonials.length === 0) return null;
  return <section className="verified-testimonials" id="testimonials" data-theme="light" aria-labelledby="testimonials-heading">
    <h2 id="testimonials-heading" className="display-heading">{firmProfile[locale].testimonialsTitle}</h2>
    <div>{approvedTestimonials.map(item => <figure key={item.name}><blockquote>{item.quote[locale]}</blockquote><figcaption>{item.name} · {item.role[locale]}</figcaption></figure>)}</div>
  </section>;
}
