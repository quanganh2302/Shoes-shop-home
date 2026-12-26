"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import styles from "@/app/main.module.scss";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselApi, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { useAutoAdvance } from "@/components/ui/use-auto-advance";
import { assetUrl } from "@/lib/format";
import { cn } from "@/lib/utils";

const control =
  "flex items-center justify-center rounded-full bg-black/40 text-white transition-colors hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

const Hero = ({ maxDiscount }: { maxDiscount: number }) => {
  const slides = [
    { image: "gender-nam", title: "Hàng mới về", text: "Những mẫu vừa lên kệ cho nam, nữ và trẻ em.", action: "Xem hàng mới", href: "/hang-moi" },
    ...(maxDiscount > 0
      ? [{ image: "gender-nu", title: `Giảm đến ${maxDiscount}%`, text: "Chọn sớm để còn đủ size bạn cần.", action: "Mua hàng giảm giá", href: "/khuyen-mai" }]
      : []),
    { image: "hero", title: "Bước nhẹ mỗi ngày", text: "Giày chạy bộ êm chân, thân lưới thoáng.", action: "Mua giày chạy bộ", href: `/tim-kiem?q=${encodeURIComponent("chạy bộ")}` },
  ];

  const [api, setApi] = useState<CarouselApi>();
  const [index, setIndex] = useState(0);
  const { paused, togglePaused, holdProps } = useAutoAdvance(useCallback(() => api?.scrollNext(), [api]), 5000);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setIndex(api.selectedScrollSnap());
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <Carousel setApi={setApi} opts={{ loop: true }} aria-label="Banner nổi bật" className="group/hero" {...holdProps}>
      <CarouselContent className="ml-0">
        {slides.map((slide, i) => (
          <CarouselItem key={slide.image} aria-hidden={i !== index} className="relative h-[52vh] min-h-[360px] max-h-[600px] pl-0 md:h-[62vh]">
            <img
              src={assetUrl(`/images/site/${slide.image}.webp`)}
              alt=""
              fetchPriority={i === 0 ? "high" : "low"}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
            <div className="absolute inset-0 flex items-center px-6 pb-8 sm:px-20">
              <div className="max-w-[520px] font-futura text-white">
                <h2 className="text-4xl font-bold sm:text-6xl">{slide.title}</h2>
                <p className="mt-3 text-lg sm:text-xl">{slide.text}</p>
                <Button asChild size="xl" className={cn("mt-6 uppercase font-futura font-semibold", styles.hoverBtn1)}>
                  <Link href={slide.href} tabIndex={i === index ? undefined : -1}>{slide.action}</Link>
                </Button>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      <button type="button" aria-label="Banner trước" onClick={() => api?.scrollPrev()} className={cn(control, "absolute left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 sm:flex")}>
        <ChevronLeft />
      </button>
      <button type="button" aria-label="Banner sau" onClick={() => api?.scrollNext()} className={cn(control, "absolute right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 sm:flex")}>
        <ChevronRight />
      </button>
      <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-1">
        {slides.map((slide, i) => (
          <button key={slide.image} type="button" aria-label={`Banner ${i + 1}: ${slide.title}`} aria-current={i === index} onClick={() => api?.scrollTo(i)} className="flex h-8 items-center px-1">
            <span className={cn("block h-2 rounded-full bg-white transition-all", i === index ? "w-7" : "w-2 opacity-60")} />
          </button>
        ))}
        <button type="button" aria-label={paused ? "Chạy banner" : "Tạm dừng banner"} onClick={togglePaused} className={cn(control, "ml-1 h-8 w-8")}>
          {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
        </button>
      </div>
    </Carousel>
  );
};

export default Hero;
