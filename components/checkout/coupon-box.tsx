"use client";

import { useCallback, useEffect, useState } from "react";
import { Tag, X } from "lucide-react";
import { errorMessage } from "@/components/checkout/error-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatVnd } from "@/lib/format";
import { api } from "@/lib/http";
import { ShopCoupon } from "@/lib/shop-types";
import { useCart } from "@/store/cart";

interface Quote {
  code: string;
  subtotal: number;
  discount: number;
  problem: string;
}

/** Mã đang gắn với giỏ, tính lại mỗi khi tạm tính đổi. Số tiền cuối cùng do server tính khi đặt hàng. */
export const useCoupon = (subtotal: number) => {
  const code = useCart((s) => s.coupon);
  const setCode = useCart((s) => s.setCoupon);
  const [quote, setQuote] = useState<Quote | null>(null);
  const [round, setRound] = useState(0);

  useEffect(() => {
    if (!code || !subtotal) return;
    let stale = false;
    api<{ discount: number }>("/shop/coupons", { code, subtotal })
      .then(({ discount }) => ({ discount, problem: "" }))
      .catch((e) => ({ discount: 0, problem: errorMessage(e) }))
      .then((result) => !stale && setQuote({ code, subtotal, ...result }));
    return () => {
      stale = true;
    };
  }, [code, subtotal, round]);

  const current = quote && quote.code === code && quote.subtotal === subtotal ? quote : null;
  return {
    code,
    setCode,
    pending: !!code && !!subtotal && !current,
    discount: current?.discount ?? 0,
    problem: current?.problem ?? "",
    recheck: useCallback(() => setRound((n) => n + 1), []),
  };
};

export const CouponBox = ({ coupon, subtotal }: { coupon: ReturnType<typeof useCoupon>; subtotal: number }) => {
  const [text, setText] = useState("");
  const [offers, setOffers] = useState<ShopCoupon[]>([]);

  useEffect(() => {
    api<ShopCoupon[]>("/shop/coupons").then(setOffers).catch(() => {});
  }, []);

  const apply = (code: string) => {
    if (!code.trim()) return;
    coupon.setCode(code.trim().toUpperCase());
    setText("");
  };

  return (
    <div className="space-y-3 border-y border-borderLine py-4 text-sm">
      <p className="flex items-center gap-2 font-semibold"><Tag className="h-4 w-4 text-primary" aria-hidden /> Mã giảm giá</p>
      {coupon.code ? (
        <div className="flex items-center justify-between gap-2 rounded-md bg-primary-primary50 px-3 py-2">
          <p aria-live="polite" className="min-w-0">
            <span className="font-bold">{coupon.code}</span>{" "}
            {coupon.pending ? "đang kiểm tra…" : coupon.problem ? <span className="block text-destructive">{coupon.problem}</span> : `giảm ${formatVnd(coupon.discount)}`}
          </p>
          <button type="button" onClick={() => coupon.setCode(null)} aria-label={`Bỏ mã ${coupon.code}`} className="p-1 hover:text-destructive"><X className="h-4 w-4" /></button>
        </div>
      ) : (
        <div className="flex gap-2">
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            // Ô này nằm trong form đặt hàng: Enter chỉ áp mã, không gửi đơn
            onKeyDown={(e) => {
              if (e.key !== "Enter") return;
              e.preventDefault();
              apply(text);
            }}
            aria-label="Nhập mã giảm giá"
            placeholder="Nhập mã"
            autoComplete="off"
            maxLength={30}
            className="border-borderLine uppercase placeholder:normal-case focus-visible:border-primary"
          />
          <Button type="button" variant="outline" className="border-primary" onClick={() => apply(text)}>Áp dụng</Button>
        </div>
      )}
      {offers.length > 0 && (
        <ul className="space-y-2">
          {offers.filter((o) => o.code !== coupon.code).map((o) => (
            <li key={o.code} className="flex items-center justify-between gap-3 rounded-md border border-dashed border-primary-primary200 px-3 py-2">
              <span className="min-w-0">
                <span className="block font-semibold">{o.code}</span>
                <span className="block text-xs text-muted-foreground">
                  {o.description}
                  {subtotal < o.minSubtotal ? `. Mua thêm ${formatVnd(o.minSubtotal - subtotal)} để dùng` : o.minSubtotal > 0 && `, đơn từ ${formatVnd(o.minSubtotal)}`}
                </span>
              </span>
              <button type="button" disabled={subtotal < o.minSubtotal} onClick={() => apply(o.code)} aria-label={`Dùng mã ${o.code}`} className="shrink-0 font-semibold text-primary underline underline-offset-4 disabled:text-muted-foreground disabled:no-underline">
                Dùng
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
