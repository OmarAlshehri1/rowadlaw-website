import { notFound } from "next/navigation";
import InternalPage from "@/components/InternalPages";
import { routes,isRoute } from "@/lib/routes";
import { routeMetadata } from "@/lib/metadata";
export function generateStaticParams() { return routes.filter(Boolean).map(route=>({slug:route.split("/")})); }
type Props = {params:Promise<{slug:string[]}>};
export async function generateMetadata({params}:Props) { const route=(await params).slug.join("/"); if(!isRoute(route))return {title:"الصفحة غير موجودة",robots:{index:false,follow:false}}; return routeMetadata("ar",route); }
export default async function Page({params}:Props) { const route=(await params).slug.join("/"); if(!isRoute(route))notFound();return <InternalPage locale="ar" route={route}/>; }
