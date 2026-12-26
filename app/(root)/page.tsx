import Link from "next/link";
import styles from "@/app/main.module.scss";
import Countdown from "@/components/blocks/countdown";
import { ProductColorsProvider } from "@/components/blocks/product-card/product-colors";
import ProductRow from "@/components/blocks/product-row";
import SectionHeading from "@/components/blocks/section-heading";
import Blog from "@/components/sections/blog";
import Hero from "@/components/sections/hero";
import PinSection from "@/components/sections/pin-section/pin-section";
import ProductTabs from "@/components/sections/product-tabs";
import RecentlyViewed from "@/components/sections/recently-viewed";
import ShopIntro from "@/components/sections/shop-intro";
import Trending from "@/components/sections/trending";
import { Button } from "@/components/ui/button";
import { assetUrl } from "@/lib/format";
import { getHomeData } from "@/lib/home";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Wonders Shop",
  description: "Wonders - giày thể thao và sneaker cho nam, nữ và trẻ em",
  path: "/",
});

const block = "mt-10 px-3 sm:mt-14 sm:px-8";

const HomePage = async () => {
  const { products, pinned, bestSellers, deals, maxDiscount, categories } = await getHomeData();

  return (
    <ProductColorsProvider products={products}>
      <h1 className="sr-only">Wonders - giày thể thao và sneaker</h1>
      <Hero maxDiscount={maxDiscount} />
      <ShopIntro categories={categories} />

      {deals && (
        <section className="mt-10 bg-primary-primary50 px-3 py-8 sm:mt-14 sm:px-8">
          <SectionHeading title={deals.name ? `Đang giảm giá: ${deals.name}` : "Đang giảm giá"} href="/khuyen-mai">
            <Countdown endsAt={deals.endsAt} />
          </SectionHeading>
          <ProductRow products={deals.products} />
        </section>
      )}

      {pinned && <PinSection product={pinned} className="mt-10 sm:mt-14" />}

      {bestSellers.length > 0 && (
        <section className={block}>
          <SectionHeading title="Bán chạy" href="/tat-ca" />
          <ProductRow
            products={bestSellers.map((b) => b.product)}
            sold={Object.fromEntries(bestSellers.map((b) => [b.product.id, b.sold]))}
          />
        </section>
      )}

      <Trending className={block} />

      {products.length > 0 && (
        <section className={block}>
          <ProductTabs products={products} />
        </section>
      )}

      <div className="relative mt-10 h-[280px] overflow-hidden sm:mt-14 sm:h-[380px]">
        <img className="h-full w-full object-cover" src={assetUrl("/images/site/gender-tre-em.webp")} alt="" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-l from-black/70 to-transparent" />
        <div className="absolute inset-y-0 right-0 flex max-w-[520px] flex-col items-end justify-center px-6 text-right font-futura text-white sm:px-20">
          <h2 className="text-3xl font-bold sm:text-4xl">Giày cho bé đi học, đi chơi</h2>
          <p className="mt-2 sm:text-lg">Dễ xỏ, dễ tháo, đế chống trượt.</p>
          <Button asChild className={cn("mt-5 h-11 px-8 uppercase font-semibold", styles.hoverBtn1)}>
            <Link href="/tre-em">Mua giày trẻ em</Link>
          </Button>
        </div>
      </div>

      <RecentlyViewed className={block} />
      <Blog className={cn("container", styles.layoutMargin)} />
    </ProductColorsProvider>
  );
};

export default HomePage;
