import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import OrderView from "@/components/checkout/order-view";
import { Button } from "@/components/ui/button";
import { getOrderByCode } from "@/lib/orders";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Đơn hàng | Wonders Shop", robots: { index: false, follow: false } };

export default async function OrderPage({ params }: { params: { code: string } }) {
  const order = await getOrderByCode(params.code);
  if (!order) notFound();

  return (
    <main className="container my-8 space-y-8 sm:my-12">
      <header className="text-center">
        <h1 className="text-3xl font-bold">Cảm ơn bạn đã đặt hàng!</h1>
        <p className="mt-3">
          Mã đơn hàng: <strong className="text-xl tracking-wider text-primary">{order.code}</strong>
        </p>
        <p className="mt-1 text-sm text-gray">Lưu lại mã này và số điện thoại đặt hàng để tra cứu đơn.</p>
      </header>
      <OrderView order={order} />
      <div className="flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href="/">Tiếp tục mua sắm</Link>
        </Button>
        <Button asChild variant="outline" className="border-primary">
          <Link href="/order-lookup">Tra cứu đơn hàng</Link>
        </Button>
      </div>
    </main>
  );
}
