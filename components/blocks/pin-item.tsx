"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ShopProduct } from "@/lib/shop-types";
import ProductCard from "./product-card/product-card";

interface PinItemProps {
  product: ShopProduct;
  className?: string;
}

const PinItem: React.FC<PinItemProps> = ({ product, className }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className={cn("pinPoint absolute left-[calc(22%-16px)] top-[34%] z-30 flex items-center justify-center", className)}
    >
      <div className="pinZoom pointer-events-none"></div>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={`Xem sản phẩm ${product.name}`}
        className="relative h-8 w-8 rounded-full bg-destructive after:absolute after:right-1/4 after:top-1/4 after:h-4 after:w-4 after:rounded-full after:bg-background after:content-[''] hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      ></button>

      <div className={cn("pin-productCard absolute -left-[62px] top-12 sm:-top-24 sm:left-14", open && "active")}>
        <ProductCard product={product} compact className="w-[200px]" />
      </div>
    </div>
  );
};

export default PinItem;
