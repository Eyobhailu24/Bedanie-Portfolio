import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import { getSnapshot } from "@/lib/portfolio-store";
import { AdminPreview } from "@/components/admin/preview";
export default async function PreviewPage() {
  if (!(await isAdmin())) redirect("/admin");
  return <AdminPreview initial={(await getSnapshot()).data} />;
}
