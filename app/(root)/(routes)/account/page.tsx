import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import LogoutButton from "@/components/account/logout-button";
import { STATUS_BADGE, formatDate } from "@/components/checkout/order-status";
import { Button } from "@/components/ui/button";
import { ADMIN_ROLE, getSession } from "@/lib/auth";
import { formatVnd } from "@/lib/format";
import { getOrdersOfUser } from "@/lib/orders";
import { ORDER_STATUS_LABEL } from "@/lib/shop-types";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Tài khoản | Wonders Shop", robots: { index: false, follow: false } };

export default async function AccountPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  const orders = await getOrdersOfUser(session.userId);

  return (
    <main className="container my-8 min-h-[50vh] space-y-8 sm:my-12">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Xin chào, {session.name}</h1>
          <p className="mt-1 text-gray">{session.email}</p>
        </div>
        <div className="flex flex-wrap items-start gap-3">
          {session.role === ADMIN_ROLE && (
            <Button asChild>
              <Link href="/dashboard">Vào trang quản trị</Link>
            </Button>
          )}
          <LogoutButton />
        </div>
      </header>

      <section>
        <h2 className="mb-4 text-xl font-bold">Lịch sử đơn hàng</h2>
        {orders.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-lg py-12 text-center shadow-cardShadow">
            <p>Bạn chưa có đơn hàng nào.</p>
            <Button asChild>
              <Link href="/">Mua sắm ngay</Link>
            </Button>
          </div>
        ) : (
          <ul className="space-y-3">
            {orders.map((order) => (
              <li key={order.id}>
                <Link href={`/order/${order.code}`} className="flex flex-wrap items-center justify-between gap-3 rounded-lg p-4 shadow-cardShadow hover:bg-primary-primary50">
                  <span>
                    <span className="block font-bold tracking-wider">{order.code}</span>
                    <span className="block text-sm text-gray">
                      {formatDate(order.createdAt)} · {order.items.reduce((n, i) => n + i.quantity, 0)} sản phẩm
                    </span>
                  </span>
                  <span className={`rounded-full px-3 py-1 text-sm font-semibold ${STATUS_BADGE[order.status]}`}>{ORDER_STATUS_LABEL[order.status]}</span>
                  <span className="font-semibold">{formatVnd(order.total)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
