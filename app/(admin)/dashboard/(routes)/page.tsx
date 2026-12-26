import Link from "next/link";
import { AlertTriangle, ArrowUpRight, CircleDollarSign, ShoppingBag, UsersRound } from "lucide-react";
import { formatVnd } from "@/lib/format";
import { panel } from "@/admin/components/crud/page";
import { ResetDemoButton } from "@/admin/components/dashboard/reset-demo-button";
import { StatusBadge } from "@/admin/components/orders/badges";
import { LOW_STOCK, getDashboard } from "@/admin/lib/dashboard";

export default async function DashboardPage() {
  const data = await getDashboard();
  const max = Math.max(1, ...data.days.map((d) => d.amount));
  const stats = [
    { label: "Doanh thu", value: formatVnd(data.revenue), note: "Tổng trong 7 ngày, không tính đơn huỷ", icon: CircleDollarSign },
    { label: "Đơn hàng mới", value: data.orderCount, note: "Trong 7 ngày, không tính đơn huỷ", icon: ShoppingBag },
    { label: "Sắp hết hàng", value: data.lowStockCount, note: `Phân loại còn từ ${LOW_STOCK} trở xuống`, icon: AlertTriangle },
    { label: "Khách hàng", value: data.customers, note: "Khách mua trong 7 ngày", icon: UsersRound },
  ];
  const empty = (text: string) => <p className="py-8 text-center text-sm text-[#68708d]">{text}</p>;

  return (
    <div className="mx-auto max-w-[1600px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#68708d]">Wonders / Dashboard</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#1a212d]">Tổng quan</h1>
          <p className="mt-2 text-sm text-[#68708d]">Theo dõi hoạt động cửa hàng trong 7 ngày qua.</p>
        </div>
        <ResetDemoButton />
      </div>
      <section aria-label="Chỉ số tổng quan" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, note, icon: Icon }) => (
          <article key={label} className={`${panel} p-5`}>
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[#68708d]">{label}</p>
              <span className="rounded-lg bg-[#f2f4f8] p-2 text-[#2c344f]">
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-5 font-heading text-2xl font-bold tracking-tight">{value}</p>
            <p className="mt-2 text-xs text-[#68708d]">{note}</p>
          </article>
        ))}
      </section>
      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(290px,1fr)]">
        <section className={`${panel} p-6`}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold">Doanh thu 7 ngày</h2>
              <p className="mt-1 text-sm text-[#68708d]">Tổng giá trị đơn hàng theo ngày</p>
            </div>
            <span className="rounded-full bg-[#f2f4f8] px-3 py-1 text-xs text-[#68708d]">7 ngày qua</span>
          </div>
          <p className="mt-6 font-heading text-2xl font-bold">{formatVnd(data.revenue)}</p>
          <div
            className="mt-6 flex h-48 items-end gap-3 border-b border-[#e0e3eb] sm:gap-6"
            role="img"
            aria-label={`Doanh thu theo ngày: ${data.days.map((d) => `${d.day} ${formatVnd(d.amount)}`).join(", ")}`}
          >
            {data.days.map((day) => (
              <div key={day.day} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <span className="w-full max-w-12 rounded-t-md bg-[#2c344f]" style={{ height: `${(day.amount / max) * 85}%` }} title={formatVnd(day.amount)} />
                <span className="pb-2 text-xs text-[#68708d]">{day.day}</span>
              </div>
            ))}
          </div>
        </section>
        <section className={`${panel} p-6`}>
          <h2 className="text-lg font-bold">Bán chạy nhất</h2>
          <p className="mt-1 text-sm text-[#68708d]">Theo số lượng trong 30 ngày</p>
          <div className="mt-5 divide-y divide-[#eef0f5]">
            {data.bestSellers.map((item, i) => (
              <div key={item.key} className="flex items-center gap-3 py-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f2f4f8] font-heading font-bold text-[#68708d]">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">
                    {item.name} · {item.colorName}
                  </p>
                  <p className="mt-1 text-xs text-[#68708d]">{item.quantity} sản phẩm đã bán</p>
                </div>
                <span className="text-sm font-semibold">{formatVnd(item.revenue)}</span>
              </div>
            ))}
            {!data.bestSellers.length && empty("Chưa có sản phẩm nào được bán")}
          </div>
        </section>
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(290px,1fr)]">
        <section className={`${panel} overflow-hidden`}>
          <div className="flex justify-between px-6 pt-6">
            <div>
              <h2 className="text-lg font-bold">Đơn hàng gần đây</h2>
              <p className="mt-1 text-sm text-[#68708d]">5 đơn hàng mới nhất</p>
            </div>
            <Link href="/dashboard/orders" className="text-sm font-medium underline-offset-4 hover:underline">
              Xem tất cả
            </Link>
          </div>
          <div className="overflow-x-auto px-6 pb-4">
            <table className="mt-5 w-full min-w-[540px] text-left text-sm">
              <thead className="border-b text-xs text-[#68708d]">
                <tr>
                  <th className="py-3 font-medium">Đơn hàng</th>
                  <th className="py-3 font-medium">Khách hàng</th>
                  <th className="py-3 font-medium">Trạng thái</th>
                  <th className="py-3 text-right font-medium">Tổng tiền</th>
                </tr>
              </thead>
              <tbody>
                {data.recent.map((order) => (
                  <tr key={order.id} className="border-b border-[#eef0f5] last:border-0">
                    <td className="py-4 font-semibold">
                      <Link href={`/dashboard/orders/${order.id}`} className="underline-offset-4 hover:underline">
                        {order.code}
                      </Link>
                    </td>
                    <td className="py-4">{order.customerName}</td>
                    <td className="py-4">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="py-4 text-right font-medium">{formatVnd(order.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!data.recent.length && empty("Chưa có đơn hàng nào")}
          </div>
        </section>
        <section className={`${panel} p-6`}>
          <div className="flex justify-between">
            <div>
              <h2 className="text-lg font-bold">Sắp hết hàng</h2>
              <p className="mt-1 text-sm text-[#68708d]">Các phân loại cần bổ sung</p>
            </div>
            <ArrowUpRight className="h-5 w-5 text-[#68708d]" aria-hidden="true" />
          </div>
          <div className="mt-5 divide-y divide-[#eef0f5]">
            {data.lowStock.map((item) => (
              <Link key={item.id} href={`/dashboard/products/${item.Product.id}`} className="flex items-center justify-between gap-3 py-4">
                <div>
                  <p className="text-sm font-semibold">{item.Product.name}</p>
                  <p className="mt-1 text-xs text-[#68708d]">
                    {item.Product.Color.name} / Size {item.sizeValue}
                  </p>
                </div>
                <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">Còn {Number(item.qty_in_stoke)}</span>
              </Link>
            ))}
            {!data.lowStock.length && empty("Không có phân loại nào sắp hết")}
          </div>
        </section>
      </div>
    </div>
  );
}
