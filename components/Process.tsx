import { homepage, type Locale } from "@/lib/content";
export default function Process({locale}: {locale: Locale}) {
  const h = homepage[locale];
  return <section id="approach" data-theme="light" className="work-process" aria-labelledby="approach-heading">
    <div className="work-process-heading"><h2 id="approach-heading" className="display-heading" data-line-reveal>{h.approachHeading}</h2><p>{h.approachIntro}</p></div>
    <ol className="work-process-steps">{h.steps.map(([title,description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol>
  </section>;
}
