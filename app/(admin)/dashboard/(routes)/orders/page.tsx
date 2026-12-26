import Link from "next/link";
import { Prisma } from "@prisma/client";
import prismadb from "@/lib/prismadb";
import { formatVnd } from "@/lib/format";
import { ORDER_STATUS_LABEL, OrderStatusKey, PAYMENT_LABEL } from "@/lib/shop-types";
import { Page, PageHeader, panel } from "@/admin/components/crud/page";
import { PaidBadge, StatusBadge } from "@/admin/components/orders/badges";
import { Button } from "@/admin/components/ui/button";
import { Input } from "@/admin/components/ui/input";
import { formatDateTime } from "@/admin/lib/format";

const PAGE_SIZE = 20;
const STATUSES = Object.keys(ORDER_STATUS_LABEL) as OrderStatusKey[];

export default async function OrdersPage({ searchParams }: { searchParams: { status?: string; q?: string; page?: string } }) {
  const status = STATUSES.find((s) => s === searchParams.status);
  const q = typeof searchParams.q === "string" ? searchParams.q.trim() : "";
  const search: Prisma.OrderWhereInput = q
    ? {
        OR: [
          { code: { contains: q, mode: "insensitive" } },
          { customerName: { contains: q, mode: "insensitive" } },
          { phone: { contains: q } },
        ],
      }
    : {};
  const where = { ...search, ...(status ? { status } : {}) };

  const counts = await prismadb.order.groupBy({ by: ["status"], where: search, _count: { _all: true } });
  const countOf = (s: OrderStatusKey) => counts.find((c) => c.status === s)?._count._all ?? 0;
  const allCount = counts.reduce((sum, c) => sum + c._count._all, 0);
  const total = status ? countOf(status) : allCount;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(pages, Math.max(1, Math.floor(Number(searchParams.page)) || 1));
  const orders = await prismadb.order.findMany({
    where,
    include: { items: { select: { quantity: true } } },
    orderBy: { createdAt: "desc" },
    skip: (page - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
  });

  const hrefOf = (next: { status?: string; page?: number }) => ({
    pathname: "/dashboard/orders",
    query: { ...(next.status ? { status: next.status } : {}), ...(q ? { q } : {}), ...(next.page && next.page > 1 ? { page: next.page } : {}) },
  });
  const tabs = [
    { key: undefined, label: "Tất cả", count: allCount },
    ...STATUSES.map((s) => ({ key: s, label: ORDER_STATUS_LABEL[s], count: countOf(s) })),
  ];

  return (
    <Page>
      <PageHeader title="Đơn hàng" description="Theo dõi và xử lý đơn của khách" />
      <nav aria-label="Lọc theo trạng thái" className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <Link
            key={tab.label}
            href={hrefOf({ status: tab.key })}
            aria-current={tab.key === status ? "page" : undefined}
            className={`rounded-full border px-4 py-2 text-sm font-medium ${tab.key === status ? "border-[#080a12] bg-[#080a12] text-white" : "border-[#dce1ec] bg-white text-[#68708d]"}`}
          >
            {tab.label} ({tab.count})
          </Link>
        ))}
      </nav>
      {/* Không đặt action: form GET gửi về chính URL hiện tại, giữ được basePath */}
      <form method="get" className="flex max-w-lg gap-2">
        {status && <input type="hidden" name="status" value={status} />}
        <Input key={q} name="q" type="search" defaultValue={q} aria-label="Tìm đơn hàng" placeholder="Tìm theo mã đơn, tên, số điện thoại" className="bg-white" />
        <Button type="submit" variant="outline">
          Tìm
        </Button>
      </form>
      <div className={`${panel} overflow-x-auto`}>
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="border-b text-xs text-[#68708d]">
            <tr>
              {["Mã đơn", "Khách hàng", "Số điện thoại", "Số SP", "Tổng tiền", "Thanh toán", "Trạng thái", "Ngày đặt"].map((h) => (
                <th key={h} className="px-4 py-3 font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-[#eef0f5] last:border-0 hover:bg-[#f7f8fb]">
                <td className="px-4 py-3 font-semibold">
                  <Link href={`/dashboard/orders/${order.id}`} className="underline-offset-4 hover:underline">
                    {order.code}
                  </Link>
                </td>
                <td className="px-4 py-3">{order.customerName}</td>
                <td className="px-4 py-3">{order.phone}</td>
                <td className="px-4 py-3">{order.items.reduce((sum, i) => sum + i.quantity, 0)}</td>
                <td className="px-4 py-3 font-medium">{formatVnd(order.total)}</td>
                <td className="space-y-1 px-4 py-3">
                  <p className="text-xs text-[#68708d]">{PAYMENT_LABEL[order.paymentMethod]}</p>
                  <PaidBadge paid={order.isPaid} />
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={order.status} />
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-[#68708d]">{formatDateTime(order.createdAt)}</td>
              </tr>
            ))}
            {!orders.length && (
              <tr>
                <td colSpan={8} className="h-24 text-center text-[#68708d]">
                  {q || status ? "Không tìm thấy đơn hàng phù hợp" : "Chưa có đơn hàng nào"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {pages > 1 && (
        <div className="flex items-center justify-end gap-3 text-sm text-[#68708d]">
          Trang {page}/{pages}
          {page > 1 && (
            <Link className="rounded-md border bg-white px-3 py-2" href={hrefOf({ status, page: page - 1 })}>
              Trước
            </Link>
          )}
          {page < pages && (
            <Link className="rounded-md border bg-white px-3 py-2" href={hrefOf({ status, page: page + 1 })}>
              Sau
            </Link>
          )}
        </div>
      )}
    </Page>
  );
}
