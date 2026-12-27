import { Check } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import ReviewForm from "@/components/checkout/review-form";
import { formatDate } from "@/components/checkout/order-status";
import { Totals } from "@/components/checkout/totals";
import { assetUrl, formatVnd } from "@/lib/format";
import { ORDER_STATUS_LABEL, OrderStatusKey, PAYMENT_LABEL, ShopOrder, variantLabel } from "@/lib/shop-types";

const steps: OrderStatusKey[] = ["PENDING", "CONFIRMED", "SHIPPING", "COMPLETED"];

const OrderView = ({ order }: { order: ShopOrder }) => {
  const current = steps.indexOf(order.status);
  const timeOf = (status: OrderStatusKey) => {
    // Đơn đặt trước khi có dòng thời gian chỉ biết giờ đặt
    const at = order.events.find((e) => e.status === status)?.createdAt ?? (status === "PENDING" ? order.createdAt : null);
    return at && formatDate(at);
  };
  const details: [string, string][] = [
    ["Người nhận", order.customerName],
    ["Số điện thoại", order.phone],
    ...(order.email ? ([["Email", order.email]] as [string, string][]) : []),
    ["Địa chỉ", order.address],
    ...(order.note ? ([["Ghi chú", order.note]] as [string, string][]) : []),
    ["Phương thức thanh toán", PAYMENT_LABEL[order.paymentMethod]],
    ["Trạng thái thanh toán", order.isPaid ? "Đã thanh toán" : "Chưa thanh toán"],
    ["Ngày đặt", formatDate(order.createdAt)],
  ];

  return (
    <div className="space-y-8">
      {order.status === "CANCELLED" ? (
        <p className="rounded-lg border border-destructive p-4 font-semibold text-destructive">
          Trạng thái: {ORDER_STATUS_LABEL.CANCELLED}{timeOf("CANCELLED") && ` lúc ${timeOf("CANCELLED")}`}. Đơn hàng này sẽ không được giao.
        </p>
      ) : (
        <ol aria-label="Trạng thái đơn hàng" className="grid grid-cols-4 text-center text-xs sm:text-sm">
          {steps.map((step, i) => (
            <li key={step} aria-current={i === current ? "step" : undefined} className="relative px-1">
              {i > 0 && <span aria-hidden className={`absolute right-1/2 top-4 h-0.5 w-full ${i <= current ? "bg-primary" : "bg-borderLine"}`} />}
              <span className={`relative z-10 mx-auto flex h-8 w-8 items-center justify-center rounded-full border-2 ${i <= current ? "border-primary bg-primary text-primary-foreground" : "border-borderLine bg-background text-gray"}`}>
                {i <= current ? <Check className="h-4 w-4" aria-hidden /> : i + 1}
              </span>
              <span className={`mt-2 block ${i === current ? "font-bold text-primary" : "text-gray"}`}>{ORDER_STATUS_LABEL[step]}</span>
              {i <= current && timeOf(step) && <span className="block text-xs text-gray">{timeOf(step)}</span>}
            </li>
          ))}
        </ol>
      )}

      {order.paymentMethod === "BANK" && !order.isPaid && order.status !== "CANCELLED" && (
        <section className="rounded-lg border-2 border-dashed border-primary bg-primary-primary50 p-5">
          <h2 className="text-lg font-bold">Thông tin chuyển khoản (mô phỏng)</h2>
          <p className="mt-1 text-sm font-semibold text-destructive">Đây là bản demo, vui lòng không chuyển tiền thật.</p>
          <div className="mt-4 flex flex-wrap items-center gap-6">
          {/* Nội dung là chữ thường, không phải mã VietQR: app ngân hàng quét sẽ không ra lệnh chuyển tiền */}
          <QRCodeSVG value={`DEMO WONDERS - KHONG CHUYEN TIEN THAT - ${order.code} - ${order.total}`} size={148} marginSize={2} title="Mã QR mô phỏng" className="rounded-md bg-white" />
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
            <dt>Ngân hàng</dt>
            <dd className="font-semibold">Ngân hàng Demo</dd>
            <dt>Số tài khoản</dt>
            <dd className="font-semibold">0000 0000 0000</dd>
            <dt>Số tiền</dt>
            <dd className="font-semibold">{formatVnd(order.total)}</dd>
            <dt>Nội dung</dt>
            <dd className="font-semibold">{order.code}</dd>
          </dl>
          </div>
        </section>
      )}

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <section className="rounded-lg p-5 shadow-cardShadow">
          <h2 className="text-xl font-bold">Sản phẩm</h2>
          <ul>
            {order.items.map((item) => (
              <li key={item.id} className="flex gap-3 border-b border-borderLine py-3 text-sm">
                <img src={assetUrl(item.image)} alt="" className="h-24 w-20 shrink-0 rounded-sm object-cover" />
                <div className="min-w-0 grow">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-gray">
                    {variantLabel(item.colorName, item.sizeValue)}
                  </p>
                  <p className="text-gray">
                    {formatVnd(item.unitPrice)} × {item.quantity}
                  </p>
                  {order.status === "COMPLETED" && item.productId && <ReviewForm orderCode={order.code} item={item} />}
                </div>
                <p className="shrink-0 font-semibold">{formatVnd(item.unitPrice * item.quantity)}</p>
              </li>
            ))}
          </ul>
          <div className="pt-4">
            <Totals subtotal={order.subtotal} shippingFee={order.shippingFee} discount={order.discount} total={order.total} />
          </div>
        </section>
        <section className="rounded-lg p-5 shadow-cardShadow">
          <h2 className="mb-3 text-xl font-bold">Thông tin giao hàng</h2>
          <dl className="space-y-2 text-sm">
            {details.map(([label, value]) => (
              <div key={label}>
                <dt className="text-gray">{label}</dt>
                <dd className="break-words font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
};

export default OrderView;
