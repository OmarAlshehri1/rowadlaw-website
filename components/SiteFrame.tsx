import { content, type Locale } from "@/lib/content";
import { type PageRoute } from "@/lib/routes";
import Header from "./Header";
import Footer from "./Footer";
import EditorialMotion from "./EditorialMotion";
export default function SiteFrame({locale,route,children}: {locale:Locale;route:PageRoute;children:React.ReactNode}) {
  return <>
    <a className="skip-link" href="#main">{content[locale].skip}</a>
    <Header locale={locale} route={route}/>
    <main id="main" tabIndex={-1} className="internal-main"><EditorialMotion/>{children}</main>
    <Footer locale={locale} route={route}/>
  </>;
}
