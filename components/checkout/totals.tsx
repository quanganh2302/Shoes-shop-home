import { formatVnd } from "@/lib/format";
import { FREE_SHIP_FROM } from "@/lib/shop-types";

export const FreeShipProgress = ({ subtotal }: { subtotal: number }) => (
  <div>
    <p className="text-sm">
      {subtotal >= FREE_SHIP_FROM ? (
        <span className="font-semibold text-primary">Đơn hàng được miễn phí vận chuyển.</span>
      ) : (
        <>
          Mua thêm <span className="font-semibold text-primary">{formatVnd(FREE_SHIP_FROM - subtotal)}</span> để được miễn phí vận chuyển.
        </>
      )}
    </p>
    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-primary-primary50" aria-hidden>
      <div className="h-full bg-primary transition-all" style={{ width: `${Math.min(100, (subtotal / FREE_SHIP_FROM) * 100)}%` }} />
    </div>
  </div>
);

export const Totals = ({ subtotal, shippingFee, discount = 0, total }: { subtotal: number; shippingFee: number; discount?: number; total: number }) => (
  <dl className="space-y-2 text-sm">
    <div className="flex justify-between gap-4">
      <dt>Tạm tính</dt>
      <dd>{formatVnd(subtotal)}</dd>
    </div>
    <div className="flex justify-between gap-4">
      <dt>Phí vận chuyển</dt>
      <dd>{shippingFee ? formatVnd(shippingFee) : "Miễn phí"}</dd>
    </div>
    {discount > 0 && (
      <div className="flex justify-between gap-4 text-primary">
        <dt>Mã giảm giá</dt>
        <dd>-{formatVnd(discount)}</dd>
      </div>
    )}
    <div className="flex justify-between gap-4 border-t border-borderLine pt-3 text-base font-bold">
      <dt>Tổng cộng</dt>
      <dd>{formatVnd(total)}</dd>
    </div>
  </dl>
);
