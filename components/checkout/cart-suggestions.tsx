"use client";

import { useEffect, useState } from "react";
import ProductRow from "@/components/blocks/product-row";
import SectionHeading from "@/components/blocks/section-heading";
import { api } from "@/lib/http";
import { FREE_SHIP_FROM, ShopProduct } from "@/lib/shop-types";

/** Gợi ý thêm cho giỏ. Chưa đủ miễn phí vận chuyển thì đưa đôi rẻ nhất vừa đủ lên đầu. */
const CartSuggestions = ({ productIds, subtotal }: { productIds: string[]; subtotal: number }) => {
  const [products, setProducts] = useState<ShopProduct[]>([]);
  const key = Array.from(new Set(productIds)).sort().join(",");

  useEffect(() => {
    let stale = false;
    api<ShopProduct[]>(`/shop/products?suggest=${encodeURIComponent(key)}`)
      .then((list) => !stale && setProducts(list))
      .catch(() => {});
    return () => {
      stale = true;
    };
  }, [key]);

  if (!products.length) return null;
  const missing = FREE_SHIP_FROM - subtotal;
  const fits = (p: ShopProduct) => (p.finalPrice >= missing ? p.finalPrice : Infinity);
  const shown = missing > 0 ? products.slice().sort((a, b) => fits(a) - fits(b) || 0) : products;

  return (
    <section className="mt-12">
      <SectionHeading title={missing > 0 ? "Thêm một đôi để được miễn phí vận chuyển" : "Có thể bạn cũng thích"} />
      <ProductRow products={shown} />
    </section>
  );
};

export default CartSuggestions;
