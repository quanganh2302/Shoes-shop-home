import Link from "next/link";
import styles from "@/app/main.module.scss";
import Blog from "@/components/sections/blog";
import Collection from "@/components/sections/collection";
import Hero from "@/components/sections/hero";
import NewArrival from "@/components/sections/new-arrivals";
import PinSection from "@/components/sections/pin-section/pin-section";
import Trending from "@/components/sections/trending";
import { Button } from "@/components/ui/button";
import { assetUrl } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { getShopProducts } from "@/lib/shop";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Wonders Shop",
  description: "Wonders - giày thể thao và sneaker cho nam, nữ và trẻ em",
  path: "/",
});

const HomePage = async () => {
  const products = await getShopProducts();
  const featured = products.filter((p) => p.isFeatured);

  return (
    <div>
      <Hero />
      <NewArrival products={products.slice(0, 8)} className={styles.layoutMargin} />
      <Trending className={styles.layoutMargin} />
      <div className="relative mt-12 lg:mt-16 mb-28 lg:mb-16">
        <img
          className="w-full min-h-[260px] object-cover"
          src={assetUrl("/images/site/banner-running.webp")}
          alt="Bộ sưu tập giày chạy bộ"
        />
        <Button
          asChild
          className={cn(
            "absolute lg:bottom-8 lg:left-6 lg:translate-x-0 -bottom-16 left-1/2 -translate-x-1/2 h-11 px-10 uppercase font-futura font-semibold",
            styles.hoverBtn1
          )}
        >
          <Link href={`/tim-kiem?q=${encodeURIComponent("chạy bộ")}`}>Mua giày chạy bộ</Link>
        </Button>
      </div>
      <Collection className={styles.layoutMargin} />
      <PinSection products={featured.length ? featured : products} className={styles.layoutMargin} />
      <Blog className={cn("container", styles.layoutMargin)} />
    </div>
  );
};

export default HomePage;
