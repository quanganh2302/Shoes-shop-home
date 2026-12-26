import { redirect } from "next/navigation";
import Navbar from "@/admin/components/navbar";
import { ADMIN_ROLE, getSession } from "@/lib/auth";
// Trang quản lý luôn đọc dữ liệu mới, không dựng sẵn lúc build.
export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  // Lớp kiểm tra thứ hai, ngoài middleware.ts
  if ((await getSession())?.role !== ADMIN_ROLE) redirect("/admin/sign-in");
  return <div className="min-h-screen lg:pl-64"><Navbar /><main className="min-w-0">{children}</main></div>;
}
