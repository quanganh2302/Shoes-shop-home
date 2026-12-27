/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { notFound } from "next/navigation";
import prismadb from "@/lib/prismadb";
import { NEXT_STATUS } from "@/lib/orders";
import { assetUrl, formatVnd } from "@/lib/format";
import { PAYMENT_LABEL, variantLabel } from "@/lib/shop-types";
import { Page, PageHeader, panel } from "@/admin/components/crud/page";
import { PaidBadge, StatusBadge } from "@/admin/components/orders/badges";
import { OrderActions } from "@/admin/components/orders/order-actions";
import { Button } from "@/admin/components/ui/button";
import { formatDateTime } from "@/admin/lib/format";

export default async function OrderPage({ params }: { params: { orderId: string } }) {
  const order = await prismadb.order.findUnique({ where: { id: params.orderId }, include: { items: true, events: { orderBy: { createdAt: "asc" } } } });
  if (!order) notFound();

  const customer = [
    ["Họ tên", order.customerName],
    ["Số điện thoại", order.phone],
    ["Email", order.email ?? "Không có"],
    ["Địa chỉ", order.address],
    ["Ghi chú", order.note ?? "Không có"],
  ];

  return (
    <Page>
      <PageHeader title={`Đơn ${order.code}`} description={`Đặt lúc ${formatDateTime(order.createdAt)}`}>
        <Button asChild variant="outline">
          <Link href="/dashboard/orders">Quay lại danh sách</Link>
        </Button>
      </PageHeader>
      <div className={`${panel} flex flex-wrap items-center justify-between gap-4 p-5`}>
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={order.status} />
          <PaidBadge paid={order.isPaid} />
          <span className="text-sm text-[#68708d]">{PAYMENT_LABEL[order.paymentMethod]}</span>
        </div>
        <OrderActions orderId={order.id} next={NEXT_STATUS[order.status]} canPay={!order.isPaid && order.status !== "CANCELLED"} />
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(290px,1fr)]">
        <section className={`${panel} p-6`}>
          <h2 className="text-lg font-bold">Sản phẩm</h2>
          <ul className="mt-3 divide-y divide-[#eef0f5]">
            {order.items.map((item) => (
              <li key={item.id} className="flex items-center gap-4 py-4">
                <img src={assetUrl(item.image)} alt={item.name} className="h-16 w-16 shrink-0 rounded-lg border object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-[#68708d]">
                    Màu {variantLabel(item.colorName, item.sizeValue)}
                  </p>
                  <p className="text-sm text-[#68708d]">
                    {formatVnd(item.unitPrice)} × {item.quantity}
                  </p>
                </div>
                <p className="font-medium">{formatVnd(item.unitPrice * item.quantity)}</p>
              </li>
            ))}
          </ul>
          <dl className="space-y-2 border-t pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-[#68708d]">Tạm tính</dt>
              <dd>{formatVnd(order.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#68708d]">Phí vận chuyển</dt>
              <dd>{order.shippingFee ? formatVnd(order.shippingFee) : "Miễn phí"}</dd>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between">
                <dt className="text-[#68708d]">Mã giảm giá {order.couponCode}</dt>
                <dd>-{formatVnd(order.discount)}</dd>
              </div>
            )}
            <div className="flex justify-between text-base font-bold">
              <dt>Tổng cộng</dt>
              <dd>{formatVnd(order.total)}</dd>
            </div>
          </dl>
        </section>
        <div className="space-y-5">
        <section className={`${panel} h-fit p-6`}>
          <h2 className="text-lg font-bold">Khách hàng</h2>
          <dl className="mt-4 space-y-3 text-sm">
            {customer.map(([label, value]) => (
              <div key={label}>
                <dt className="text-[#68708d]">{label}</dt>
                <dd className="mt-0.5 break-words font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className={`${panel} h-fit p-6`}>
          <h2 className="text-lg font-bold">Lịch sử đơn</h2>
          <ol className="mt-4 space-y-3 text-sm">
            {order.events.map((event) => (
              <li key={event.id} className="flex items-center justify-between gap-3">
                <StatusBadge status={event.status} />
                <span className="text-[#68708d]">{formatDateTime(event.createdAt)}</span>
              </li>
            ))}
          </ol>
        </section>
        </div>
      </div>
    </Page>
  );
}
