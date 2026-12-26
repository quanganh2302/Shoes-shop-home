"use client";

import ProductCard from "@/components/blocks/product-card/product-card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { ShopProduct } from "@/lib/shop-types";
import { cn } from "@/lib/utils";

const arrow = "top-[35%] z-20 h-10 w-10 bg-background shadow hover:bg-primary hover:text-primary-foreground disabled:hidden";

interface Props {
  products: ShopProduct[];
  /** Số đôi đã bán, theo id sản phẩm */
  sold?: Record<string, number>;
}

/** Hàng sản phẩm vuốt ngang. */
const ProductRow = ({ products, sold }: Props) => (
  <Carousel opts={{ align: "start" }}>
    <CarouselContent className="-ml-3">
      {products.map((product) => (
        <CarouselItem key={product.id} className="mb-2 basis-[46%] pl-3 sm:basis-1/3 lg:basis-1/4 xl:basis-1/5">
          <ProductCard product={product} sold={sold?.[product.id]} />
        </CarouselItem>
      ))}
    </CarouselContent>
    <CarouselPrevious className={cn("left-1", arrow)} />
    <CarouselNext className={cn("right-1", arrow)} />
  </Carousel>
);

export default ProductRow;
