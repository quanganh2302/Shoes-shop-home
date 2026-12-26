"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import styles from "@/app/main.module.scss";
import textStyle from "@/lib/styles";
import TitleSection from "@/components/blocks/title-section";
import ProductCard from "@/components/blocks/product-card/product-card";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { ShopProduct } from "@/lib/shop-types";

interface Props {
  products: ShopProduct[];
  className?: string;
}

const NewArrival: React.FC<Props> = ({ products, className }) => {
  if (!products.length) return null;

  return (
    <div className={cn(styles.container, className)}>
      <TitleSection className="pb-2" title="Hàng mới về" />
      <div className="w-full text-end">
        <Link href="/tat-ca" className={cn("inline-block", textStyle.base, styles.underlineTrans)}>
          Xem tất cả
        </Link>
      </div>
      <Carousel
        opts={{ align: "start", breakpoints: { "(min-width: 1280px)": { active: false } } }}
        className={cn("mt-2 w-full", styles.sliderCarousel)}
      >
        <CarouselContent>
          {products.slice(0, 4).map((product) => (
            <CarouselItem key={product.id} className="mb-2 basis-4/5 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
              <ProductCard product={product} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

export default NewArrival;
