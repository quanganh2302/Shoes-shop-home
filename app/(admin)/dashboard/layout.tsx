import Navbar from "@/admin/components/navbar";
// Trang quản lý luôn đọc dữ liệu mới, không dựng sẵn lúc build.
export const dynamic = "force-dynamic";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen lg:pl-64"><Navbar /><main className="min-w-0">{children}</main></div>;
}
