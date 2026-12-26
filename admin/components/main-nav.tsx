"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, Boxes, Tags, Layers, ListTree, Award, Footprints, Palette, Ruler, Users, TicketPercent, BadgePercent, Star, UserRound, Shield, ReceiptText, type LucideIcon } from "lucide-react";

type Item = { label: string; path: string; icon: LucideIcon };
const groups: { title?: string; items: Item[] }[] = [
  { items: [{ label: "Tổng quan", path: "", icon: LayoutDashboard }, { label: "Đơn hàng", path: "orders", icon: ReceiptText }] },
  { title: "Sản phẩm", items: [
    { label: "Sản phẩm", path: "products", icon: Package }, { label: "Tồn kho theo size", path: "product-items", icon: Boxes },
    { label: "Danh mục", path: "categories", icon: ListTree }, { label: "Bộ sưu tập", path: "collections", icon: Layers },
    { label: "Sản phẩm trong bộ sưu tập", path: "products-collections", icon: Tags }, { label: "Thương hiệu", path: "brands", icon: Award },
    { label: "Kiểu dáng", path: "styles", icon: Footprints }, { label: "Màu sắc", path: "colors", icon: Palette },
    { label: "Size", path: "sizes", icon: Ruler }, { label: "Giới tính", path: "genders", icon: Users },
  ] },
  { title: "Bán hàng", items: [
    { label: "Khuyến mãi", path: "promotions", icon: TicketPercent }, { label: "Mã giảm giá", path: "coupons", icon: BadgePercent },
    { label: "Đánh giá", path: "reviews", icon: Star },
  ] },
  { title: "Khách hàng", items: [{ label: "Người dùng", path: "users", icon: UserRound }, { label: "Vai trò", path: "roles", icon: Shield }] },
];
export function MainNav({ onNavigate, pendingCount = 0 }: { onNavigate?: () => void; pendingCount?: number }) {
  const pathname = usePathname();
  return <nav aria-label="Điều hướng chính" className="space-y-5">{groups.map((group, index) => <div key={group.title ?? index}>
    {group.title && <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#818ba9]">{group.title}</p>}
    <div className="space-y-1">{group.items.map(({ label, path, icon: Icon }) => {
      const href = `/dashboard${path ? `/${path}` : ""}`;
      const active = pathname === href || (path !== "" && pathname.startsWith(`${href}/`));
      return <Link key={href} href={href} onClick={onNavigate} aria-current={active ? "page" : undefined} className={`flex min-h-10 items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${active ? "bg-[#fdda0d] text-[#080a12]" : "text-[#d0d9fb] hover:bg-[#1a212d]"}`}><Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" /><span>{label}</span>{path === "orders" && pendingCount > 0 && <span title="Đơn chờ xác nhận" className={`ml-auto rounded-full px-2 py-0.5 text-[11px] font-semibold ${active ? "bg-[#080a12] text-white" : "bg-[#2c344f] text-white"}`}>{pendingCount}</span>}</Link>;
    })}</div>
  </div>)}</nav>;
}
