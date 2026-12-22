import "../globals.css";
import OrganizationSchema from "@/components/OrganizationSchema";
export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" dir="ltr"><body><OrganizationSchema locale="en"/>{children}</body></html>;
}
