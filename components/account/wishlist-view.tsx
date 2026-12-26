"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import ProductCard from "@/components/blocks/product-card/product-card";
import { errorMessage } from "@/components/checkout/error-message";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/http";
import { ShopProduct } from "@/lib/shop-types";
import { useHydrated, useWishlist } from "@/store/cart";

const WishlistView = () => {
  const hydrated = useHydrated();
  const ids = useWishlist((s) => s.ids);
  const [products, setProducts] = useState<ShopProduct[] | null>(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const key = ids.join(",");

  useEffect(() => {
    let active = true;
    const all = key ? key.split(",") : [];
    // API nhận tối đa 60 id mỗi lần.
    const pages = Array.from({ length: Math.ceil(all.length / 60) }, (_, i) => all.slice(i * 60, i * 60 + 60));
    setError("");
    Promise.all(pages.map((page) => api<ShopProduct[]>(`/shop/products?ids=${page.map(encodeURIComponent).join(",")}`)))
      .then((result) => active && setProducts(result.flat()))
      .catch((e) => active && setError(errorMessage(e)));
    return () => {
      active = false;
    };
  }, [key, attempt]);

  // Giữ đúng thứ tự mới thích trước, và bỏ ngay mẫu vừa bỏ thích.
  const shown = ids.flatMap((id) => products?.find((p) => p.id === id) ?? []);

  if (error) {
    return (
      <div role="alert" className="flex flex-col items-center gap-4 py-16 text-center">
        <p className="text-destructive">{error}</p>
        <Button onClick={() => setAttempt(attempt + 1)}>Thử lại</Button>
      </div>
    );
  }
  if (!hydrated || (ids.length > 0 && !products)) return <p className="py-16 text-center text-gray">Đang tải danh sách yêu thích…</p>;
  if (!shown.length) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <p>Danh sách yêu thích của bạn đang trống.</p>
        <Button asChild>
          <Link href="/">Tiếp tục mua sắm</Link>
        </Button>
      </div>
    );
  }
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 xl:grid-cols-4">
      {shown.map((product) => (
        <li key={product.id} className="min-w-0">
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
};

export default WishlistView;
