"use client";

import { useState } from "react";
import Link from "next/link";
import ProductCard from "@/components/blocks/product-card/product-card";
import SectionHeading from "@/components/blocks/section-heading";
import { ACCESSORIES, ShopProduct } from "@/lib/shop-types";
import { cn } from "@/lib/utils";

const TABS = [
  { label: "Tất cả", href: "/hang-moi" },
  { label: "Nam", href: "/nam" },
  { label: "Nữ", href: "/nu" },
  { label: "Trẻ em", href: "/tre-em" },
  { label: "Phụ kiện", href: "/phu-kien" },
];

/** Lưới hàng mới, lọc theo nhóm hàng ngay tại chỗ. `products` đã xếp mới nhất trước. */
const ProductTabs = ({ products }: { products: ShopProduct[] }) => {
  const [tab, setTab] = useState(TABS[0]);
  const shown = products.filter((p) => tab === TABS[0] || p.gender === tab.label).slice(0, 8);

  return (
    <>
      <SectionHeading title="Hàng mới về">
        <div role="group" aria-label="Lọc hàng mới" className="flex gap-2">
          {TABS.map((t) => (
            <button
              key={t.label}
              type="button"
              aria-pressed={t === tab}
              onClick={() => setTab(t)}
              className={cn(
                "h-9 whitespace-nowrap rounded-full border px-3 text-sm font-semibold transition-colors sm:px-4",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                t === tab ? "border-primary bg-primary text-white" : "border-borderLine hover:border-primary hover:text-primary"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </SectionHeading>
      <div key={tab.label} className="grid grid-cols-2 gap-x-3 gap-y-6 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500 sm:grid-cols-3 lg:grid-cols-4">
        {shown.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link
          href={tab.href}
          className="inline-flex h-11 items-center rounded-md border-2 border-primary px-8 font-futura font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
        >
          {tab === TABS[0] ? "Xem tất cả hàng mới" : `Xem tất cả ${tab.label === ACCESSORIES ? "" : "giày "}${tab.label.toLowerCase()}`}
        </Link>
      </div>
    </>
  );
};

export default ProductTabs;
