import "../globals.css";
import OrganizationSchema from "@/components/OrganizationSchema";
export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="ar" dir="rtl"><body><OrganizationSchema locale="ar"/>{children}</body></html>;
}
