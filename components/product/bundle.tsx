"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import SectionHeading from "@/components/blocks/section-heading";
import { Button } from "@/components/ui/button";
import { assetUrl, formatVnd } from "@/lib/format";
import { FREE_SHIP_FROM, isOneSize, ShopProduct } from "@/lib/shop-types";
import { useCart } from "@/store/cart";

/** Mua kèm: chọn size cho cả hai món rồi thêm vào giỏ một lần. */
const Bundle = ({ products, className }: { products: [ShopProduct, ShopProduct]; className?: string }) => {
  const [sizes, setSizes] = useState<Record<string, string>>(() =>
    // Hàng không chia size thì khỏi phải chọn
    Object.fromEntries(products.filter((p) => isOneSize(p.sizes)).map((p) => [p.id, p.sizes[0].size]))
  );
  const [error, setError] = useState(false);
  const add = useCart((s) => s.add);
  const setOpen = useCart((s) => s.setOpen);
  const total = products[0].finalPrice + products[1].finalPrice;

  const addAll = () => {
    if (products.some((p) => !sizes[p.id])) return setError(true);
    products.forEach((p) => add(p, sizes[p.id]));
    setError(false);
    setOpen(true);
  };

  return (
    <section className={className}>
      <SectionHeading title="Mua kèm" />
      <div className="flex flex-col gap-5 rounded-lg border border-borderLine p-4 font-futura md:flex-row md:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-4">
          {products.map((p, i) => (
            <div key={p.id} className="contents">
              {i > 0 && <Plus className="h-5 w-5 shrink-0 text-primary" aria-hidden />}
              <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center">
                <img src={assetUrl(p.avatarURL)} alt={`${p.name} màu ${p.color.name}`} className="aspect-square w-full rounded-md object-cover sm:h-28 sm:w-28" />
                <div className="min-w-0 text-sm">
                  <Link href={p.href} className="block truncate text-base font-semibold hover:text-primary">{p.name}</Link>
                  <p className="text-muted-foreground">{p.color.name}{i === 0 && " · đang xem"}</p>
                  <p className={p.discount ? "font-semibold text-destructive" : "font-semibold"}>{formatVnd(p.finalPrice)}</p>
                  {!isOneSize(p.sizes) && (
                    <select
                      aria-label={`Size ${p.name}`}
                      value={sizes[p.id] ?? ""}
                      onChange={(e) => {
                        setSizes({ ...sizes, [p.id]: e.target.value });
                        setError(false);
                      }}
                      className="mt-2 h-9 w-full rounded-md border border-borderLine bg-background px-2 focus-visible:border-primary focus-visible:outline-none sm:w-32"
                    >
                      <option value="" disabled>Chọn size</option>
                      {p.sizes.map((s) => (
                        <option key={s.size} value={s.size} disabled={s.stock < 1}>
                          {s.size}{s.stock < 1 ? " (hết hàng)" : ""}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="md:w-60 md:border-l md:border-borderLine md:pl-5">
          <p className="text-sm">Tổng cộng 2 sản phẩm</p>
          <p className="text-2xl font-bold">{formatVnd(total)}</p>
          {total >= FREE_SHIP_FROM && <p className="text-sm text-primary">Được miễn phí vận chuyển</p>}
          <Button type="button" onClick={addAll} className="mt-3 h-11 w-full uppercase">Thêm cả hai vào giỏ</Button>
          <p role="alert" className="mt-1 min-h-5 text-sm font-semibold text-destructive">{error && "Vui lòng chọn size trước khi thêm vào giỏ"}</p>
        </div>
      </div>
    </section>
  );
};

export default Bundle;
