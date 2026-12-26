"use client";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/http";
import { ShopProduct } from "@/lib/shop-types";
import { CartLine, useCart } from "@/store/cart";

const signature = (lines: CartLine[]) => lines.map((l) => `${l.productId}|${l.size}|${l.quantity}|${l.finalPrice}`).join();

/** Cập nhật giá, tồn kho của giỏ khi mở màn hình. notice có nội dung nếu giỏ bị thay đổi. */
export const useRefreshCart = () => {
  const [notice, setNotice] = useState("");

  const refresh = useCallback(async () => {
    // persist đọc localStorage đồng bộ nên tới đây giỏ đã có dữ liệu.
    const ids = Array.from(new Set(useCart.getState().lines.map((l) => l.productId)));
    if (!ids.length) return;
    try {
      const products = await api<ShopProduct[]>(`/shop/products?ids=${ids.map(encodeURIComponent).join(",")}`);
      const { lines, refresh: apply } = useCart.getState();
      // Giỏ vừa có thêm mẫu khác trong lúc chờ: bỏ qua để không xoá nhầm.
      if (lines.some((l) => !ids.includes(l.productId))) return;
      const before = signature(lines);
      apply(products);
      if (signature(useCart.getState().lines) !== before) {
        setNotice("Giỏ hàng vừa được cập nhật theo giá và tồn kho mới nhất.");
      }
    } catch {
      // Giữ nguyên giỏ đang có; server vẫn kiểm tra lại khi đặt hàng.
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { notice, refresh };
};
