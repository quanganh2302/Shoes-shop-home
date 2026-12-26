"use client";

import { useContext } from "react";
import ProductRow from "@/components/blocks/product-row";
import SectionHeading from "@/components/blocks/section-heading";
import { ProductColors } from "@/components/blocks/product-card/product-colors";
import { useHydrated, useRecentlyViewed } from "@/store/cart";

const RecentlyViewed = ({ className, exclude }: { className?: string; exclude?: string }) => {
  const products = useContext(ProductColors);
  const ids = useRecentlyViewed((s) => s.ids);
  const hydrated = useHydrated();
  const recent = hydrated ? ids.filter((id) => id !== exclude).flatMap((id) => products.get(id) ?? []) : [];
  if (!recent.length) return null;

  return (
    <section className={className}>
      <SectionHeading title="Bạn vừa xem" />
      <ProductRow products={recent} />
    </section>
  );
};

export default RecentlyViewed;
