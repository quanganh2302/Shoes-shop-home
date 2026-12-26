"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import styles from "@/app/main.module.scss";
import textStyle from "@/lib/styles";
import TitleSection from "@/components/blocks/title-section";
import ProductCard from "@/components/blocks/product-card/product-card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { ShopProduct } from "@/lib/shop-types";

interface Props {
  products: ShopProduct[];
  className?: string;
}

const UMayLike: React.FC<Props> = ({ products, className }) => {
  if (!products.length) return null;
  const arrow = "top-[40%] z-20 h-10 w-10 bg-background shadow hover:bg-primary hover:text-primary-foreground disabled:hidden";

  return (
    <div className={cn("xl:container", className)}>
      <TitleSection className="pb-2" title="Có thể bạn cũng thích" />
      <div className="w-full px-2 text-end">
        <Link href="/tat-ca" className={cn("inline-block", textStyle.base, styles.underlineTrans)}>
          Xem tất cả
        </Link>
      </div>
      <Carousel opts={{ align: "start" }} className={cn("mt-2 w-full px-2", styles.sliderCarousel)}>
        <CarouselContent>
          {products.map((product) => (
            <CarouselItem key={product.id} className="mb-2 basis-4/5 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
              <ProductCard product={product} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className={cn("left-3", arrow)} />
        <CarouselNext className={cn("right-3", arrow)} />
      </Carousel>
    </div>
  );
};

export default UMayLike;
