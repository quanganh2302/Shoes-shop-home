import Link from "next/link";
import { AlertTriangle, ArrowDownRight, ArrowUpRight, Ban, CalendarDays, CircleDollarSign, Footprints, Receipt, ShoppingBag, UsersRound, Wallet } from "lucide-react";
import { assetUrl, formatVnd } from "@/lib/format";
import { PAYMENT_LABEL, variantLabel } from "@/lib/shop-types";
import { cn } from "@/lib/utils";
import { panel } from "@/admin/components/crud/page";
import { ResetDemoButton } from "@/admin/components/dashboard/reset-demo-button";
import { RevenueChart } from "@/admin/components/dashboard/revenue-chart";
import { StatusBadge } from "@/admin/components/orders/badges";
import { LOW_STOCK, RANGES, Slice, getDashboard, getRange } from "@/admin/lib/dashboard";

const muted = "text-[#68708d]";

const Delta = ({ value }: { value: number | null }) => {
  if (value === null) return <span className={muted}>Kỳ trước chưa có dữ liệu</span>;
  const Icon = value < 0 ? ArrowDownRight : ArrowUpRight;
  return (
    <>
      <span className={cn("inline-flex items-center font-semibold", value > 0 ? "text-emerald-700" : value < 0 ? "text-red-700" : muted)}>
        {value !== 0 && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
        {value > 0 && "+"}
        {value}%
      </span>
      <span className={muted}>so với kỳ trước</span>
    </>
  );
};

const Panel = ({ title, note, action, className, children }: { title: string; note?: string; action?: React.ReactNode; className?: string; children: React.ReactNode }) => (
  <section className={cn(panel, "min-w-0 p-6", className)}>
    <div className="flex items-start justify-between gap-4">
      <div>
        <h2 className="text-lg font-bold">{title}</h2>
        {note && <p className={cn("mt-1 text-sm", muted)}>{note}</p>}
      </div>
      {action}
    </div>
    {children}
  </section>
);

const Empty = ({ children }: { children: string }) => <p className={cn("py-8 text-center text-sm", muted)}>{children}</p>;

const TOP_ROWS = 6;
/** `rows` xếp giảm dần; phần sau hạng 6 gộp thành một dòng để khung không quá dài. */
const Breakdown = ({ rows: all, unit }: { rows: Slice[]; unit: string }) => {
  const rest = all.length > TOP_ROWS + 1 ? all.slice(TOP_ROWS) : [];
  const rows = rest.length
    ? [...all.slice(0, TOP_ROWS), {
        label: `${rest.length} mục khác`,
        amount: rest.reduce((sum, row) => sum + row.amount, 0),
        count: rest.reduce((sum, row) => sum + row.count, 0),
      }]
    : all;
  const total = rows.reduce((sum, row) => sum + row.amount, 0);
  const max = Math.max(1, ...rows.map((row) => row.amount));
  if (!total) return <Empty>Chưa có doanh thu trong kỳ này</Empty>;
  return (
    <ul className="mt-5 space-y-4">
      {rows.map((row) => (
        <li key={row.label}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="min-w-0 truncate font-medium">{row.label}</span>
            <span className="shrink-0 font-semibold tabular-nums">{formatVnd(row.amount)}</span>
          </div>
          <span className="mt-1.5 block h-2 rounded-r bg-[#3f58c4]" style={{ width: `${(row.amount / max) * 100}%` }} />
          <p className={cn("mt-1 text-xs", muted)}>
            {Math.round((row.amount / total) * 100)}% · {row.count} {unit}
          </p>
        </li>
      ))}
    </ul>
  );
};

export default async function DashboardPage({ searchParams }: { searchParams: { range?: string } }) {
  const range = getRange(searchParams.range);
  const data = await getDashboard(range);
  const main = [
    { label: "Doanh thu", value: formatVnd(data.revenue), delta: data.delta.revenue, icon: CircleDollarSign },
    { label: "Đơn hàng", value: data.orderCount, delta: data.delta.orderCount, icon: ShoppingBag },
    { label: "Giá trị trung bình mỗi đơn", value: formatVnd(data.average), delta: data.delta.average, icon: Receipt },
    { label: "Sản phẩm đã bán", value: data.units, delta: data.delta.units, icon: Footprints },
  ];
  const secondary = [
    { label: "Doanh thu hôm nay", value: formatVnd(data.today.revenue), note: `${data.today.orders} đơn · Cả ngày hôm qua ${formatVnd(data.today.yesterday)}`, icon: CalendarDays },
    { label: "Chưa thu tiền", value: formatVnd(data.unpaid.amount), note: `${data.unpaid.count} đơn · Đã thu ${formatVnd(data.paidAmount)}`, icon: Wallet },
    { label: "Khách mua hàng", value: data.customers.total, note: `${data.customers.total - data.customers.returning} khách mới · ${data.customers.returning} khách quay lại`, icon: UsersRound },
    { label: "Tỷ lệ huỷ đơn", value: `${data.cancelled.rate}%`, note: `${data.cancelled.count} đơn đã huỷ`, icon: Ban },
  ];

  return (
    <div className="mx-auto max-w-[1600px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#1a212d]">Tổng quan</h1>
          <p className={cn("mt-2 text-sm", muted)}>Doanh thu tính theo tổng tiền các đơn không bị huỷ, gồm phí vận chuyển.</p>
        </div>
        <ResetDemoButton />
      </div>

      <nav aria-label="Chọn kỳ báo cáo" className="mb-5 mt-6 flex flex-wrap gap-2">
        {RANGES.map((r) => (
          <Link
            key={r.key}
            href={{ pathname: "/dashboard", query: { range: r.key } }}
            scroll={false}
            aria-current={r.key === range.key ? "true" : undefined}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium",
              r.key === range.key ? "border-[#070a13] bg-[#070a13] text-white" : "border-[#e0e3eb] bg-white text-[#68708d] hover:text-[#1a212d]"
            )}
          >
            {r.label} qua
          </Link>
        ))}
      </nav>

      <section aria-label="Chỉ số chính" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {main.map(({ label, value, delta, icon: Icon }) => (
          <article key={label} className={cn(panel, "p-5")}>
            <div className="flex items-center justify-between gap-2">
              <p className={cn("text-sm font-medium", muted)}>{label}</p>
              <span className="rounded-lg bg-[#f2f4f8] p-2 text-[#2c344f]"><Icon className="h-4 w-4" aria-hidden="true" /></span>
            </div>
            <p className="mt-4 font-heading text-2xl font-bold tracking-tight">{value}</p>
            <p className="mt-2 flex items-center gap-1 text-xs"><Delta value={delta} /></p>
          </article>
        ))}
        {secondary.map(({ label, value, note, icon: Icon }) => (
          <article key={label} className={cn(panel, "p-5")}>
            <p className={cn("flex items-center gap-2 text-sm font-medium", muted)}><Icon className="h-4 w-4" aria-hidden="true" />{label}</p>
            <p className="mt-3 font-heading text-xl font-bold tracking-tight">{value}</p>
            <p className={cn("mt-1 text-xs", muted)}>{note}</p>
          </article>
        ))}
      </section>

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(290px,1fr)]">
        <Panel title="Doanh thu theo thời gian" note={range.bucket === 1 ? "Mỗi cột là một ngày" : "Mỗi cột là 7 ngày"}>
          <RevenueChart key={range.key} points={data.series} />
        </Panel>
        <Panel title="Đơn hàng theo trạng thái" note={`Đơn đặt trong ${range.label} qua`}>
          <ul className="mt-4 divide-y divide-[#eef0f5]">
            {data.byStatus.map((row) => (
              <li key={row.status}>
                <Link href={{ pathname: "/dashboard/orders", query: { status: row.status } }} className="flex items-center gap-3 py-3 text-sm hover:bg-[#f8f9fc]">
                  <StatusBadge status={row.status} />
                  <span className={cn("ml-auto tabular-nums", muted)}>{formatVnd(row.amount)}</span>
                  <span className="w-8 text-right font-bold tabular-nums">{row.count}</span>
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mt-5 border-t border-[#eef0f5] pt-5 text-sm font-bold">Phương thức thanh toán</h3>
          <Breakdown rows={data.byPayment.map((p) => ({ label: PAYMENT_LABEL[p.method], amount: p.amount, count: p.count }))} unit="đơn" />
        </Panel>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        <Panel title="Doanh thu theo danh mục" note="Tiền hàng, chưa gồm phí vận chuyển">
          <Breakdown rows={data.categories} unit="sản phẩm" />
        </Panel>
        <Panel title="Doanh thu theo thương hiệu" note="Tiền hàng, chưa gồm phí vận chuyển">
          <Breakdown rows={data.brands} unit="sản phẩm" />
        </Panel>
        <Panel title="Sản phẩm bán chạy" note={`Theo số lượng bán trong ${range.label} qua`} className="lg:col-span-2 xl:col-span-1">
          <div className="mt-3 divide-y divide-[#eef0f5]">
            {data.bestSellers.map((item) => (
              <div key={item.key} className="flex items-center gap-3 py-3">
                <img src={assetUrl(item.image)} alt="" className="h-11 w-11 shrink-0 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{item.name} · {item.colorName}</p>
                  <p className={cn("mt-0.5 text-xs", muted)}>Đã bán {item.quantity} sản phẩm</p>
                </div>
                <span className="text-sm font-semibold tabular-nums">{formatVnd(item.revenue)}</span>
              </div>
            ))}
            {!data.bestSellers.length && <Empty>Chưa có sản phẩm nào được bán</Empty>}
          </div>
        </Panel>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(290px,1fr)]">
        <Panel
          title="Đơn hàng gần đây"
          note="6 đơn hàng mới nhất"
          action={<Link href="/dashboard/orders" className="whitespace-nowrap text-sm font-medium underline-offset-4 hover:underline">Xem tất cả</Link>}
        >
          <div className="overflow-x-auto">
            <table className="mt-4 w-full min-w-[540px] text-left text-sm">
              <thead className={cn("border-b text-xs", muted)}>
                <tr>
                  <th className="py-3 font-medium">Mã đơn</th>
                  <th className="py-3 font-medium">Khách hàng</th>
                  <th className="py-3 font-medium">Trạng thái</th>
                  <th className="py-3 text-right font-medium">Tổng tiền</th>
                </tr>
              </thead>
              <tbody>
                {data.recent.map((order) => (
                  <tr key={order.id} className="border-b border-[#eef0f5] last:border-0">
                    <td className="py-4 font-semibold">
                      <Link href={`/dashboard/orders/${order.id}`} className="underline-offset-4 hover:underline">{order.code}</Link>
                    </td>
                    <td className="py-4">{order.customerName}</td>
                    <td className="py-4"><StatusBadge status={order.status} /></td>
                    <td className="py-4 text-right font-medium tabular-nums">{formatVnd(order.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!data.recent.length && <Empty>Chưa có đơn hàng nào</Empty>}
          </div>
        </Panel>
        <Panel
          title="Sắp hết hàng"
          note={`${data.lowStockCount} size còn từ ${LOW_STOCK} sản phẩm trở xuống`}
          action={<AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />}
        >
          <div className="mt-3 divide-y divide-[#eef0f5]">
            {data.lowStock.map((item) => (
              <Link key={item.id} href={`/dashboard/products/${item.Product.id}`} className="flex items-center justify-between gap-3 py-3">
                <div>
                  <p className="text-sm font-semibold">{item.Product.name}</p>
                  <p className={cn("mt-0.5 text-xs", muted)}>{variantLabel(item.Product.Color.name, item.sizeValue)}</p>
                </div>
                <span className="whitespace-nowrap rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
                  {Number(item.qty_in_stoke) > 0 ? `Còn ${Number(item.qty_in_stoke)}` : "Hết hàng"}
                </span>
              </Link>
            ))}
            {!data.lowStock.length && <Empty>Không có size nào sắp hết</Empty>}
          </div>
        </Panel>
      </div>
    </div>
  );
}
