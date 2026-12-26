"use client";

import { createContext, useMemo } from "react";
import { ShopProduct } from "@/lib/shop-types";

/** Mọi sản phẩm của trang, tra theo id: thẻ sản phẩm dùng để đổi màu tại chỗ. Trống thì chấm màu là link. */
export const ProductColors = createContext<ReadonlyMap<string, ShopProduct>>(new Map());

export const ProductColorsProvider = ({ products, children }: { products: ShopProduct[]; children: React.ReactNode }) => (
  <ProductColors.Provider value={useMemo(() => new Map(products.map((p) => [p.id, p])), [products])}>
    {children}
  </ProductColors.Provider>
);
