"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { assetUrl } from "@/lib/format";
import { Carousel, CarouselApi, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

/** Ảnh lớn (vuốt hoặc bấm mũi tên) kèm hàng ảnh thu nhỏ. */
const ProductGallery: React.FC<{ images: string[]; alt: string }> = ({ images, alt }) => {
  const [api, setApi] = useState<CarouselApi>();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setIndex(api.selectedScrollSnap());
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  const arrow = "z-10 top-1/2 bottom-auto -translate-y-1/2 h-10 w-10 border-none bg-background/90 shadow hover:bg-primary hover:text-primary-foreground";

  return (
    <div className="min-w-0">
      <Carousel setApi={setApi} className="w-full">
        <CarouselContent>
          {images.map((src, i) => (
            <CarouselItem key={src}>
              <div
                className="group/zoom cursor-zoom-in overflow-hidden rounded-lg"
                onPointerMove={(e) => {
                  if (e.pointerType !== "mouse") return;
                  const box = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--zoom", `${((e.clientX - box.left) / box.width) * 100}% ${((e.clientY - box.top) / box.height) * 100}%`);
                }}
              >
              <img
                src={assetUrl(src)}
                alt={`${alt}, ảnh ${i + 1}`}
                className="aspect-square w-full object-cover object-center transition-transform duration-200 [transform-origin:var(--zoom,center)] [@media(hover:hover)]:group-hover/zoom:scale-[1.8]"
              />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {images.length > 1 && (
          <>
            <CarouselPrevious className={cn("left-3", arrow)} />
            <CarouselNext className={cn("right-3", arrow)} />
          </>
        )}
      </Carousel>
      {images.length > 1 && (
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto p-0.5">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => api?.scrollTo(i)}
              aria-label={`Xem ảnh ${i + 1}`}
              aria-current={i === index}
              className={cn(
                "w-20 shrink-0 overflow-hidden rounded-md border-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                i === index ? "border-primary" : "border-transparent"
              )}
            >
              <img src={assetUrl(src)} alt="" className="aspect-square w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
