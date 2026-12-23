import { practices, type Locale } from "@/lib/content";
import { firmProfile, practiceCategories } from "@/lib/home-content";
import { localHref, practiceHref } from "@/lib/routes";

export default function PracticeCategories({ locale }: { locale: Locale }) {
  const labels = firmProfile[locale];
  return <section className="practice-spread" id="services" data-theme="dark" aria-labelledby="services-heading">
    <div className="practice-spread-intro">
      <div className="practice-spread-title"><span className="gold-rule"/><h2 id="services-heading" className="display-heading" data-line-reveal>{labels.practiceTitle}</h2><p>{labels.practiceIntro}</p><a className="outline-cta" href={localHref(locale,"practice-areas")}>{labels.practiceCta}<span aria-hidden="true">↗</span></a></div>

    </div>
    <div className="category-list">
      {practiceCategories.map(category => <article className="practice-category" key={category.ar[0]}>
        <h3>{category[locale][0]}</h3>
        <p>{category[locale][1]}</p>
        <div className="category-links">{category.services.map(id => {
          const service = practices.find(item => item.id === id)!;
          return <a key={id} href={practiceHref(locale,id)}>{service[locale][0]}<span aria-hidden="true">↗</span></a>;
        })}</div>
      </article>)}
    </div>
  </section>;
}
