"use client";
import Link from "next/link";
import QtyChange from "@/components/blocks/qty-change";
import CartSuggestions from "@/components/checkout/cart-suggestions";
import { CouponBox, useCoupon } from "@/components/checkout/coupon-box";
import { FreeShipProgress, Totals } from "@/components/checkout/totals";
import { useRefreshCart } from "@/components/checkout/use-refresh-cart";
import { Button } from "@/components/ui/button";
import { assetUrl, formatVnd } from "@/lib/format";
import { shippingFor, variantLabel } from "@/lib/shop-types";
import { MAX_PER_LINE, cartSubtotal, useCart, useHydrated } from "@/store/cart";

const columns = "sm:grid-cols-[minmax(0,1fr)_7rem_7rem_8rem]";

const CartView = () => {
  const hydrated = useHydrated();
  const { lines, setQuantity, remove } = useCart();
  const { notice } = useRefreshCart();
  const subtotal = cartSubtotal(lines);
  const coupon = useCoupon(hydrated ? subtotal : 0);

  if (!hydrated) return <p className="py-16 text-center text-gray">Đang tải giỏ hàng…</p>;
  if (!lines.length) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <p>Giỏ hàng của bạn đang trống.</p>
        <Button asChild>
          <Link href="/">Tiếp tục mua sắm</Link>
        </Button>
      </div>
    );
  }

  const shippingFee = shippingFor(subtotal);

  return (
    <>
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <section aria-label="Sản phẩm trong giỏ">
        {notice && (
          <p role="status" className="mb-4 rounded-md bg-primary-primary50 p-3 text-sm">
            {notice}
          </p>
        )}
        <div className={`hidden gap-4 border-b border-borderLine pb-3 text-sm font-semibold sm:grid ${columns}`} aria-hidden>
          <span>Sản phẩm</span>
          <span className="text-right">Đơn giá</span>
          <span className="text-center">Số lượng</span>
          <span className="text-right">Thành tiền</span>
        </div>
        <ul>
          {lines.map((line) => {
            const label = `${line.name} ${variantLabel(line.colorName, line.size)}`;
            return (
              <li key={`${line.productId}-${line.size}`} className={`grid gap-3 border-b border-borderLine py-4 sm:items-center sm:gap-4 ${columns}`}>
                <div className="flex min-w-0 gap-4">
                  <Link href={line.href} className="shrink-0">
                    <img src={assetUrl(line.image)} alt={`${line.name} màu ${line.colorName}`} className="h-28 w-24 rounded-sm object-cover" />
                  </Link>
                  <div className="min-w-0">
                    <Link href={line.href} className="font-semibold hover:text-primary">
                      {line.name}
                    </Link>
                    <p className="text-sm text-gray">
                      {variantLabel(line.colorName, line.size)}
                    </p>
                    <button type="button" className="mt-2 text-sm underline underline-offset-4 hover:text-destructive" onClick={() => remove(line.productId, line.size)} aria-label={`Xoá ${label} khỏi giỏ`}>
                      Xoá
                    </button>
                  </div>
                </div>
                <div className="flex justify-between gap-2 text-sm sm:block sm:text-right">
                  <span className="text-gray sm:hidden">Đơn giá</span>
                  <span>
                    {formatVnd(line.finalPrice)}
                    {line.discount > 0 && <span className="ml-2 text-gray line-through sm:ml-0 sm:block">{formatVnd(line.price)}</span>}
                  </span>
                </div>
                <div className="flex items-center justify-between sm:justify-center">
                  <span className="text-sm text-gray sm:hidden">Số lượng</span>
                  <QtyChange value={line.quantity} max={Math.min(line.stock, MAX_PER_LINE)} label={label} onChange={(q) => setQuantity(line.productId, line.size, q)} />
                </div>
                <div className="flex justify-between gap-2 font-semibold sm:block sm:text-right">
                  <span className="text-sm font-normal text-gray sm:hidden">Thành tiền</span>
                  <span>{formatVnd(line.finalPrice * line.quantity)}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
      <aside className="space-y-4 rounded-lg p-5 shadow-cardShadow">
        <h2 className="text-xl font-bold">Tóm tắt đơn hàng</h2>
        <FreeShipProgress subtotal={subtotal} />
        <CouponBox coupon={coupon} subtotal={subtotal} />
        <Totals subtotal={subtotal} shippingFee={shippingFee} discount={coupon.discount} total={subtotal + shippingFee - coupon.discount} />
        <Button asChild className="h-12 w-full uppercase">
          <Link href="/checkout">Thanh toán</Link>
        </Button>
        <Link href="/" className="block text-center text-sm underline underline-offset-4 hover:text-primary">
          Tiếp tục mua sắm
        </Link>
      </aside>
    </div>
    <CartSuggestions productIds={lines.map((l) => l.productId)} subtotal={subtotal} />
    </>
  );
};

export default CartView;
