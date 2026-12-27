"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { create } from "zustand";
import { Heart, Minus, Plus, RotateCcw, Truck } from "lucide-react";
import { cn } from "@/lib/utils";
import textStyle from "@/lib/styles";
import { formatVnd } from "@/lib/format";
import { ACCESSORIES, FREE_SHIP_FROM, isOneSize, SHIPPING_FEE, ShopProduct, variantLabel } from "@/lib/shop-types";
import { MAX_PER_LINE, useCart, useHydrated, useRecentlyViewed, useWishlist } from "@/store/cart";
import ButtonSelectSize from "@/components/ui/button-change-size";
import ButtonPickedColor from "@/components/ui/button-picked-color";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Countdown from "@/components/blocks/countdown";
import Stars from "@/components/blocks/stars";
import ProductGallery from "./product-gallery";
import SizeGuide from "./size-guide";

// Giữ size đã chọn khi đổi màu (mỗi màu là một trang riêng).
const useSizeChoice = create<{ model: string; size: string | null }>(() => ({ model: "", size: null }));

const primaryButton =
  "h-12 rounded-md px-4 font-semibold uppercase transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

interface Props {
  product: ShopProduct;
  children?: React.ReactNode;
}

const ProductDetail: React.FC<Props> = ({ product, children }) => {
  const router = useRouter();
  const add = useCart((s) => s.add);
  const setOpen = useCart((s) => s.setOpen);
  const toggle = useWishlist((s) => s.toggle);
  const hydrated = useHydrated();
  const saved = useWishlist((s) => s.ids.includes(product.id)) && hydrated;

  const model = product.modelCode ?? product.id;
  const choice = useSizeChoice();
  const oneSize = isOneSize(product.sizes);
  const accessory = product.gender === ACCESSORIES;
  const chosen = product.sizes.find((s) => (oneSize || (choice.model === model && s.size === choice.size)) && s.stock > 0);
  const size = chosen?.size ?? null;
  const maxQuantity = Math.max(1, Math.min(chosen?.stock ?? MAX_PER_LINE, MAX_PER_LINE));

  const [wanted, setWanted] = useState(1);
  const quantity = Math.min(wanted, maxQuantity);
  const [error, setError] = useState(false);
  const sizeRef = useRef<HTMLDivElement>(null);

  useEffect(() => useRecentlyViewed.getState().push(product.id), [product.id]);

  // Màu này hết size đang chọn thì bỏ chọn luôn.
  useEffect(() => {
    const { model: m, size: s } = useSizeChoice.getState();
    if (s && m === model && !product.sizes.some((x) => x.size === s && x.stock > 0)) {
      useSizeChoice.setState({ size: null });
    }
  }, [model, product.sizes]);

  const pickSize = (value: string) => {
    useSizeChoice.setState({ model, size: value });
    setError(false);
  };

  const addToCart = () => {
    if (!size) {
      setError(true);
      sizeRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return false;
    }
    add(product, size, quantity);
    return true;
  };

  const onAdd = () => {
    if (!size) return void addToCart();
    const inCart = useCart.getState().lines.find((l) => l.productId === product.id && l.size === size)?.quantity ?? 0;
    if (inCart >= maxQuantity) toast.error(`Giỏ hàng đã có tối đa ${maxQuantity} sản phẩm ${variantLabel(product.color.name, size)}`);
    else addToCart();
    setOpen(true);
  };

  const onBuy = () => {
    if (addToCart()) router.push("/checkout");
  };

  const price = (
    <div className="flex flex-wrap items-baseline gap-x-3">
      <span className={cn("text-2xl font-bold", product.discount > 0 && "text-destructive")}>
        {formatVnd(product.finalPrice)}
      </span>
      {product.discount > 0 && (
        <>
          <span className="text-muted-foreground line-through">{formatVnd(product.price)}</span>
          <span className="rounded bg-destructive px-2 py-0.5 text-xs font-semibold text-destructive-foreground">
            -{product.discount}%
          </span>
        </>
      )}
    </div>
  );

  const step = "flex h-12 w-10 items-center justify-center disabled:opacity-30";

  return (
    <>
      <div className="xl:container grid gap-6 px-3 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-10">
        <ProductGallery
          images={product.images.length ? product.images : [product.avatarURL]}
          alt={`${product.name} màu ${product.color.name}`}
        />

        <div className="min-w-0 space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">{product.brand}</p>
            <h1 className="text-3xl font-bold">{product.name}</h1>
            <p className="text-sm text-muted-foreground">Mã sản phẩm: {product.sku}</p>
            {(product.rating.count > 0 || product.sold > 0) && (
              <p className="flex flex-wrap items-center gap-x-2 text-sm">
                {product.rating.count > 0 && (
                  <a href="#danh-gia" className="flex items-center gap-1.5 underline-offset-4 hover:underline">
                    <Stars value={product.rating.average} /> {product.rating.average.toLocaleString("vi-VN")} ({product.rating.count} đánh giá)
                  </a>
                )}
                {product.rating.count > 0 && product.sold > 0 && <span aria-hidden className="text-muted-foreground">·</span>}
                {product.sold > 0 && <span>Đã bán {product.sold}</span>}
              </p>
            )}
            {price}
            {product.promotion && (
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-lg bg-primary-primary50 px-4 py-3">
                <span className="font-semibold">{product.promotion.name}</span>
                <Countdown endsAt={product.promotion.endsAt} />
              </div>
            )}
          </div>

          <div>
            <p className="mb-2 text-sm">
              Màu sắc: <span className="font-semibold">{product.color.name}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((v) => (
                <ButtonPickedColor
                  key={v.id}
                  variant={v}
                  selected={v.id === product.id}
                  onPick={() => v.id !== product.id && router.push(v.href, { scroll: false })}
                />
              ))}
            </div>
          </div>

          <div ref={sizeRef}>
            {!oneSize && (
              <>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm">
                    Size (EU){size && <>: <span className="font-semibold">{size}</span></>}
                  </p>
                  {!accessory && <SizeGuide kids={product.gender === "Trẻ em"} />}
                </div>
                <ButtonSelectSize sizes={product.sizes} value={size} onSelect={pickSize} className="grid-cols-5 sm:grid-cols-6 lg:grid-cols-5" />
              </>
            )}
            <p aria-live="polite" className="mt-2 min-h-5 text-sm font-semibold text-destructive">
              {error && !size ? "Vui lòng chọn size" : chosen && chosen.stock <= 3 ? `Chỉ còn ${chosen.stock} sản phẩm` : ""}
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex gap-2">
              <div className="flex shrink-0 items-center rounded-md border" role="group" aria-label="Số lượng">
                <button type="button" className={step} aria-label="Giảm số lượng" disabled={quantity <= 1} onClick={() => setWanted(quantity - 1)}>
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-7 text-center font-semibold" aria-live="polite">{quantity}</span>
                <button type="button" className={step} aria-label="Tăng số lượng" disabled={quantity >= maxQuantity} onClick={() => setWanted(quantity + 1)}>
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button type="button" onClick={onAdd} disabled={!product.inStock} className={cn(primaryButton, textStyle.textButton, "flex-1 bg-primary text-primary-foreground")}>
                {product.inStock ? "Thêm vào giỏ hàng" : "Hết hàng"}
              </button>
              <button
                type="button"
                onClick={() => toggle(product.id)}
                aria-pressed={saved}
                aria-label={saved ? "Bỏ khỏi yêu thích" : "Thêm vào yêu thích"}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border text-primary hover:border-primary"
              >
                <Heart className={cn("h-5 w-5", saved && "fill-primary")} />
              </button>
            </div>
            {product.inStock && (
              <button type="button" onClick={onBuy} className={cn(primaryButton, textStyle.textButton, "w-full border-2 border-primary text-primary")}>
                Mua ngay
              </button>
            )}
          </div>

          <ul className="space-y-2 rounded-lg bg-muted p-4 text-sm">
            <li className="flex gap-2">
              <Truck className="h-5 w-5 shrink-0 text-primary" />
              <span>
                Miễn phí vận chuyển cho đơn từ {formatVnd(FREE_SHIP_FROM)}. Đơn dưới mức này: phí vận chuyển {formatVnd(SHIPPING_FEE)}.
              </span>
            </li>
            <li className="flex gap-2">
              <RotateCcw className="h-5 w-5 shrink-0 text-primary" />
              <span>{accessory ? "Hỗ trợ đổi hàng" : "Hỗ trợ đổi size"} trong 7 ngày với sản phẩm chưa qua sử dụng, còn nguyên {accessory ? "tem" : "hộp"}.</span>
            </li>
          </ul>

          <Accordion type="multiple" defaultValue={["description"]}>
            <AccordionItem value="description" className="border-b">
              <AccordionTrigger>Mô tả sản phẩm</AccordionTrigger>
              <AccordionContent className="leading-relaxed">{product.description}</AccordionContent>
            </AccordionItem>
            <AccordionItem value="details" className="border-b">
              <AccordionTrigger>Chi tiết sản phẩm</AccordionTrigger>
              <AccordionContent>
                <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
                  <dt className="text-muted-foreground">Kiểu dáng</dt>
                  <dd>{product.style}</dd>
                  <dt className="text-muted-foreground">Thương hiệu</dt>
                  <dd>{product.brand}</dd>
                  <dt className="text-muted-foreground">Màu sắc</dt>
                  <dd>{product.color.name}</dd>
                  {product.collections.length > 0 && (
                    <>
                      <dt className="text-muted-foreground">Bộ sưu tập</dt>
                      <dd>{product.collections.join(", ")}</dd>
                    </>
                  )}
                </dl>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>

      {children}

      {/* sticky (không fixed) để không che chân trang; cao < 80px nên nằm dưới nút menu di động */}
      <div className="sticky bottom-0 z-40 flex items-center justify-between gap-3 border-t bg-background px-3 py-2 lg:hidden">
        <div className="min-w-0">
          <p className="truncate text-xs text-muted-foreground">{size ? variantLabel(product.color.name, size) : product.color.name}</p>
          <p className="font-bold">{formatVnd(product.finalPrice)}</p>
        </div>
        <button type="button" onClick={onAdd} disabled={!product.inStock} className={cn(primaryButton, "shrink-0 bg-primary text-sm text-primary-foreground")}>
          {product.inStock ? "Thêm vào giỏ hàng" : "Hết hàng"}
        </button>
      </div>
    </>
  );
};

export default ProductDetail;
