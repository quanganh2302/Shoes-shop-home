"use client";
import Link from "next/link";
import { ShoppingBag, X } from "lucide-react";
import ShoppingCartItem from "@/components/blocks/shopping-cart-item";
import { FreeShipProgress, Totals } from "@/components/checkout/totals";
import { useRefreshCart } from "@/components/checkout/use-refresh-cart";
import { Button } from "@/components/ui/button";
import { SheetTitle } from "@/components/ui/sheet";
import { shippingFor } from "@/lib/shop-types";
import { cartCount, cartSubtotal, useCart, useHydrated } from "@/store/cart";

interface CartContentProps {
  onChange: () => void;
}

const ShoppingCartContent: React.FC<CartContentProps> = ({ onChange }) => {
  const hydrated = useHydrated();
  const lines = useCart((s) => s.lines);
  const { notice } = useRefreshCart();
  const subtotal = cartSubtotal(lines);
  const shippingFee = shippingFor(subtotal);

  return (
    <div className="flex min-h-full flex-col px-4 font-futura">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-borderLine bg-background py-6">
        <SheetTitle className="font-futura text-2xl font-bold">Giỏ hàng{hydrated && lines.length > 0 && ` (${cartCount(lines)})`}</SheetTitle>
        <button type="button" onClick={onChange} aria-label="Đóng giỏ hàng" className="hover:text-primary">
          <X className="h-6 w-6" />
        </button>
      </header>

      {!hydrated ? (
        <p className="py-10 text-center text-gray">Đang tải giỏ hàng…</p>
      ) : lines.length === 0 ? (
        <div className="flex grow flex-col items-center justify-center gap-4 py-16 text-center">
          <ShoppingBag className="h-12 w-12 text-primary" aria-hidden />
          <p>Giỏ hàng của bạn đang trống.</p>
          <Button asChild>
            <Link href="/" onClick={onChange}>
              Tiếp tục mua sắm
            </Link>
          </Button>
        </div>
      ) : (
        <>
          {notice && (
            <p role="status" className="mt-4 rounded-md bg-primary-primary50 p-3 text-sm">
              {notice}
            </p>
          )}
          <ul className="grow">
            {lines.map((line) => (
              <ShoppingCartItem key={`${line.productId}-${line.size}`} line={line} onNavigate={onChange} />
            ))}
          </ul>
          <footer className="sticky bottom-0 space-y-4 border-t border-borderLine bg-background py-4">
            <FreeShipProgress subtotal={subtotal} />
            <Totals subtotal={subtotal} shippingFee={shippingFee} total={subtotal + shippingFee} />
            <div className="grid grid-cols-2 gap-3">
              <Button asChild variant="outline" className="h-12 border-primary uppercase">
                <Link href="/cart" onClick={onChange}>
                  Xem giỏ hàng
                </Link>
              </Button>
              <Button asChild className="h-12 uppercase">
                <Link href="/checkout" onClick={onChange}>
                  Thanh toán
                </Link>
              </Button>
            </div>
          </footer>
        </>
      )}
    </div>
  );
};

export default ShoppingCartContent;
