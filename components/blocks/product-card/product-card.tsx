"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Heart, X } from "lucide-react";
import { cn } from "@/lib/utils";
import textStyle from "@/lib/styles";
import { assetUrl, formatVnd } from "@/lib/format";
import { ShopProduct } from "@/lib/shop-types";
import { useCart, useHydrated, useWishlist } from "@/store/cart";
import ButtonSelectSize from "@/components/ui/button-change-size";
import MyStyle from "./product-card.module.scss";

interface Props {
  product: ShopProduct;
  className?: string;
  /** Bỏ thanh thêm nhanh (dùng trong khung ghim) */
  compact?: boolean;
}

type Mode = "idle" | "sizes" | "added";

const ProductCard: React.FC<Props> = ({ product, className, compact }) => {
  const [mode, setMode] = useState<Mode>("idle");
  const sizesRef = useRef<HTMLDivElement>(null);
  const add = useCart((s) => s.add);
  const setOpen = useCart((s) => s.setOpen);
  const toggle = useWishlist((s) => s.toggle);
  const hydrated = useHydrated();
  const saved = useWishlist((s) => s.ids.includes(product.id)) && hydrated;

  useEffect(() => {
    if (mode === "sizes") sizesRef.current?.querySelector<HTMLButtonElement>("button:not(:disabled)")?.focus();
    if (mode !== "added") return;
    const timer = setTimeout(() => setMode("idle"), 1500);
    return () => clearTimeout(timer);
  }, [mode]);

  const pickSize = (size: string) => {
    add(product, size);
    setMode("added");
    setOpen(true);
  };

  return (
    <div
      className={cn("relative flex w-full flex-col bg-background text-left shadow-cardShadow", MyStyle.card, className)}
      onMouseLeave={() => mode === "sizes" && setMode("idle")}
      onKeyDown={(e) => e.key === "Escape" && setMode("idle")}
    >
      <div className={cn("relative w-full overflow-hidden", compact ? "aspect-square" : "aspect-[3/4]")}>
        <img
          src={assetUrl(product.avatarURL)}
          alt={`${product.name} màu ${product.color.name}`}
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />

        <div className="absolute left-2 top-2 flex flex-col items-start gap-1 text-xs font-semibold">
          {product.discount > 0 && (
            <span className="rounded bg-destructive px-2 py-1 text-destructive-foreground">-{product.discount}%</span>
          )}
          {!product.inStock && <span className="rounded bg-foreground px-2 py-1 text-background">Hết hàng</span>}
        </div>

        <button
          type="button"
          onClick={() => toggle(product.id)}
          aria-pressed={saved}
          aria-label={saved ? `Bỏ ${product.name} khỏi yêu thích` : `Thêm ${product.name} vào yêu thích`}
          className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-primary shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Heart className={cn("h-5 w-5", saved && "fill-primary")} />
        </button>

        {!compact && product.inStock && (
          <div data-mode={mode} className={cn("absolute inset-x-2 bottom-2 z-10", MyStyle.quickAdd)}>
            {mode === "sizes" ? (
              <div className="rounded-md bg-background p-2 shadow-md">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className={textStyle.sm}>Chọn size</span>
                  <button type="button" onClick={() => setMode("idle")} aria-label="Đóng chọn size" className="p-1">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <ButtonSelectSize ref={sizesRef} sizes={product.sizes} onSelect={pickSize} />
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setMode("sizes")}
                disabled={mode === "added"}
                aria-label={mode === "added" ? undefined : `Thêm ${product.name} vào giỏ hàng`}
                className={cn(
                  "h-11 w-full rounded-md bg-background/95 uppercase shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  textStyle.textButton
                )}
              >
                {mode === "added" ? "Đã thêm vào giỏ" : "Thêm vào giỏ"}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="w-full p-2">
        {/* Liên kết phủ cả thẻ; các nút nằm trên nó nhờ z-10 */}
        <Link
          href={product.href}
          className={cn(
            textStyle.h4,
            "line-clamp-2 after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-primary"
          )}
        >
          {product.name}
        </Link>
        <div className="flex flex-wrap items-center gap-x-2">
          {product.discount > 0 ? (
            <>
              <span className={cn(textStyle.sm, "font-semibold text-destructive")}>{formatVnd(product.finalPrice)}</span>
              <span className={cn(textStyle.sm, "text-muted-foreground line-through")}>{formatVnd(product.price)}</span>
            </>
          ) : (
            <span className={textStyle.sm}>{formatVnd(product.finalPrice)}</span>
          )}
        </div>
        <div className="mt-1 flex items-center gap-1" aria-label={`Màu: ${product.variants.map((v) => v.colorName).join(", ")}`}>
          {product.variants.slice(0, 3).map((v) => (
            <span key={v.id} title={v.colorName} className="h-3 w-3 rounded-full border" style={{ backgroundColor: v.colorValue }} />
          ))}
          {product.variants.length > 3 && <span className="text-xs text-muted-foreground">+{product.variants.length - 3}</span>}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
