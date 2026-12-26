"use client";
import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ShopProduct } from "@/lib/shop-types";

export interface CartLine {
  productId: string;
  size: string;
  quantity: number;
  // Bản chụp để vẽ giỏ ngay; giá cuối cùng do server tính lại khi đặt.
  name: string;
  href: string;
  image: string;
  colorName: string;
  price: number;
  finalPrice: number;
  discount: number;
  stock: number;
}

export const MAX_PER_LINE = 10;
const clamp = (n: number, stock: number) => Math.max(1, Math.min(n, stock, MAX_PER_LINE));
const same = (l: CartLine, id: string, size: string) => l.productId === id && l.size === size;

interface CartState {
  lines: CartLine[];
  /** Mã giảm giá đang gắn với giỏ */
  coupon: string | null;
  setCoupon: (code: string | null) => void;
  /** Ngăn kéo giỏ hàng trên header */
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (product: ShopProduct, size: string, quantity?: number) => void;
  setQuantity: (productId: string, size: string, quantity: number) => void;
  remove: (productId: string, size: string) => void;
  /** Cập nhật giá, tồn kho từ dữ liệu mới; bỏ dòng đã ngừng bán hoặc hết hàng */
  refresh: (products: ShopProduct[]) => void;
  clear: () => void;
}

const snapshot = (p: ShopProduct, size: string, quantity: number): CartLine | null => {
  const stock = p.sizes.find((s) => s.size === size)?.stock ?? 0;
  if (stock < 1) return null;
  return {
    productId: p.id, size, quantity: clamp(quantity, stock), name: p.name, href: p.href, image: p.avatarURL,
    colorName: p.color.name, price: p.price, finalPrice: p.finalPrice, discount: p.discount, stock,
  };
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      coupon: null,
      setCoupon: (coupon) => set({ coupon }),
      open: false,
      setOpen: (open) => set({ open }),
      add: (product, size, quantity = 1) =>
        set(({ lines }) => {
          const current = lines.find((l) => same(l, product.id, size));
          const line = snapshot(product, size, (current?.quantity ?? 0) + quantity);
          if (!line) return {};
          return { lines: current ? lines.map((l) => (l === current ? line : l)) : [...lines, line] };
        }),
      setQuantity: (id, size, quantity) =>
        set(({ lines }) => ({ lines: lines.map((l) => (same(l, id, size) ? { ...l, quantity: clamp(quantity, l.stock) } : l)) })),
      remove: (id, size) => set(({ lines }) => ({ lines: lines.filter((l) => !same(l, id, size)) })),
      refresh: (products) =>
        set(({ lines }) => ({
          lines: lines.flatMap((l) => {
            const product = products.find((p) => p.id === l.productId);
            const line = product && snapshot(product, l.size, l.quantity);
            return line ? [line] : [];
          }),
        })),
      clear: () => set({ lines: [], coupon: null }),
    }),
    { name: "wonders-cart", partialize: ({ lines, coupon }) => ({ lines, coupon }) }
  )
);

export const cartCount = (lines: CartLine[]) => lines.reduce((n, l) => n + l.quantity, 0);
export const cartSubtotal = (lines: CartLine[]) => lines.reduce((n, l) => n + l.finalPrice * l.quantity, 0);

interface WishlistState {
  ids: string[];
  toggle: (id: string) => void;
}
export const useWishlist = create<WishlistState>()(
  persist(
    (set) => ({
      ids: [],
      toggle: (id) => set(({ ids }) => ({ ids: ids.includes(id) ? ids.filter((x) => x !== id) : [id, ...ids] })),
    }),
    { name: "wonders-wishlist" }
  )
);

/** Sản phẩm vừa xem, mới nhất trước. */
export const useRecentlyViewed = create<{ ids: string[]; push: (id: string) => void }>()(
  persist(
    (set) => ({
      ids: [],
      push: (id) => set(({ ids }) => ({ ids: [id, ...ids.filter((x) => x !== id)].slice(0, 10) })),
    }),
    { name: "wonders-recent" }
  )
);

/** false ở lần vẽ đầu, để HTML từ server khớp trước khi đọc localStorage. */
export const useHydrated = () => {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
};
