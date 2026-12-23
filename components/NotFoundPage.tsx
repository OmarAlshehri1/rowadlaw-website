import Image from "next/image";
import Link from "next/link";
import { content, homepage, type Locale } from "@/lib/content";
import { localHref, otherLocale } from "@/lib/routes";
import { pageContent } from "@/lib/site-content";

export default function NotFoundPage({ locale }: { locale: Locale }) {
  const t = content[locale], p = pageContent[locale];
  return <main className="not-found-page" id="main">
    <Image src={locale === "ar" ? "/images/logo.png" : "/images/logo-en.png"} alt={t.name} width={240} height={locale === "ar" ? 77 : 86}/>
    <p>404</p>
    <h1>{p.notFound}</h1>
    <p>{p.notFoundBody}</p>
    <Link className="solid-cta" href={localHref(locale)}>{t.home} <span aria-hidden="true">↗</span></Link>
    <Link className="text-link" href={localHref(locale, "practice-areas")}>{homepage[locale].services} <span aria-hidden="true">↗</span></Link>
    <Link className="text-link" href={localHref(otherLocale(locale))} lang={otherLocale(locale)}>{t.switchLabel} <span aria-hidden="true">↗</span></Link>
  </main>;
}
