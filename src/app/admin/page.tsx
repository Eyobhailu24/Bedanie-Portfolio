import type { Metadata } from "next";
import { isAdmin } from "@/lib/admin-auth";
import { getSnapshot } from "@/lib/portfolio-store";
import { AdminLogin } from "@/components/admin/login";
import { AdminEditor } from "@/components/admin/editor";
import "./admin.css";
export const metadata: Metadata = {
  title: "Portfolio studio",
  robots: { index: false, follow: false },
  alternates: { canonical: "/admin" },
};
export default async function AdminPage() {
  if (!(await isAdmin())) return <AdminLogin />;
  return <AdminEditor initial={await getSnapshot()} />;
}
