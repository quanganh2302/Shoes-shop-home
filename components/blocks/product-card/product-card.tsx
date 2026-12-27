"use client";

import { useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Heart, Star, X } from "lucide-react";
import { cn } from "@/lib/utils";
import textStyle from "@/lib/styles";
import { assetUrl, formatVnd } from "@/lib/format";
import { isOneSize, ShopProduct } from "@/lib/shop-types";
import { useCart, useHydrated, useWishlist } from "@/store/cart";
import ButtonSelectSize from "@/components/ui/button-change-size";
import { ProductColors } from "./product-colors";
import MyStyle from "./product-card.module.scss";

interface Props {
  product: ShopProduct;
  className?: string;
  /** Ảnh vuông, bỏ nút thêm vào giỏ (dùng trong khung chấm đỏ) */
  compact?: boolean;
}

type Mode = "idle" | "sizes" | "added";

const ProductCard: React.FC<Props> = ({ product: initial, className, compact }) => {
  const colors = useContext(ProductColors);
  const [colorId, setColorId] = useState(initial.id);
  const product = colors.get(colorId) ?? initial;
  // Ảnh thứ hai chỉ tải khi rê chuột lần đầu
  const [hovered, setHovered] = useState(false);
  const secondImage = product.images.find((src) => src !== product.avatarURL);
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
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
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
        {hovered && secondImage && (
          <img key={secondImage} src={assetUrl(secondImage)} alt="" className={cn("absolute inset-0 h-full w-full object-cover", MyStyle.secondImage)} />
        )}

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
                onClick={() => (isOneSize(product.sizes) ? pickSize(product.sizes[0].size) : setMode("sizes"))}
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
        <div className="-ml-1.5 mt-1 flex items-center" role="group" aria-label="Màu sắc">
          {product.variants.slice(0, 3).map((v) => {
            const current = v.id === product.id;
            const dot = (
              <span
                className={cn("block h-3.5 w-3.5 rounded-full border", current && "ring-1 ring-primary ring-offset-2")}
                style={{ backgroundColor: v.colorValue }}
              />
            );
            const shared = {
              title: v.colorName,
              "aria-label": `${product.name} màu ${v.colorName}`,
              className: "relative z-10 p-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full",
            };
            return colors.has(v.id) ? (
              <button key={v.id} type="button" aria-pressed={current} onClick={() => { setColorId(v.id); setMode("idle"); }} {...shared}>
                {dot}
              </button>
            ) : (
              <Link key={v.id} href={v.href} {...shared}>{dot}</Link>
            );
          })}
          {product.variants.length > 3 && <span className="text-xs text-muted-foreground">+{product.variants.length - 3}</span>}
        </div>
        <p className="mt-1 flex h-4 items-center gap-1 text-xs text-muted-foreground">
          {product.rating.count > 0 && (
            <>
              <Star className="h-3.5 w-3.5 fill-accent text-accent" aria-hidden />
              <span aria-label={`${product.rating.average} trên 5 sao, ${product.rating.count} đánh giá`}>{product.rating.average.toLocaleString("vi-VN")}</span>
            </>
          )}
          {product.rating.count > 0 && product.sold > 0 && <span aria-hidden>·</span>}
          {product.sold > 0 && <span>Đã bán {product.sold}</span>}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
