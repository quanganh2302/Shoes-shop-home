import { redirect } from "next/navigation";
import Navbar from "@/admin/components/navbar";
import { ADMIN_ROLE, getSession } from "@/lib/auth";
import prismadb from "@/lib/prismadb";
// Trang quản lý luôn đọc dữ liệu mới, không dựng sẵn lúc build.
export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  // Lớp kiểm tra thứ hai, ngoài middleware.ts
  const session = await getSession();
  if (session?.role !== ADMIN_ROLE) redirect("/admin/sign-in");
  const pendingCount = await prismadb.order.count({ where: { status: "PENDING" } });
  return (
    <div className="min-h-screen lg:pl-64">
      <Navbar email={session.email} pendingCount={pendingCount} />
      <main className="min-w-0">{children}</main>
    </div>
  );
}
