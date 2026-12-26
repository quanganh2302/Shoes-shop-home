import Link from "next/link";
import styles from "@/app/main.module.scss";
import TitleSection from "@/components/blocks/title-section";
import Polygon from "@/components/svg/polygon";
import { Button } from "@/components/ui/button";
import { assetUrl, formatVnd } from "@/lib/format";
import { ShopProduct } from "@/lib/shop-types";
import { cn } from "@/lib/utils";

interface Props {
  title: string;
  slogan: string;
  text: string;
  image: string;
  products: ShopProduct[];
}

const GRADIENTS = [styles.gradient2, styles.gradient3, styles.gradient4, styles.gradient5];

const GenderHero = ({ title, slogan, text, image, products }: Props) => {
  const highlights = products.slice(0, 4);
  // Ưu tiên mẫu nổi bật, không trùng màu của cùng một mẫu.
  const bestSellers = Array.from(
    new Map(products.filter((p) => p.isFeatured).map((p) => [p.modelCode ?? p.id, p])).values()
  ).slice(0, 4);

  return (
    <div>
      <div className="relative w-full h-[460px] sm:h-[540px] overflow-hidden bg-black">
        <img src={assetUrl(image)} alt={title} className="w-full h-full object-cover object-center" />
        <div
          className={cn(
            "absolute inset-y-0 left-0 sm:left-8 w-full sm:w-[515px] flex items-center justify-center overflow-hidden",
            styles.polygon
          )}
        >
          <Polygon width={515} height={515} className="hidden sm:block absolute -rotate-[15deg]" />
          <div className="z-10 flex flex-col items-center text-center text-white gap-2 px-6 py-6 rounded-md bg-black/40 sm:bg-transparent sm:pt-16">
            <h2 className="font-futura text-3xl font-semibold [text-shadow:0_2px_8px_rgba(0,0,0,.6)]">{slogan}</h2>
            <p className="font-futura text-base max-w-[340px] [text-shadow:0_2px_8px_rgba(0,0,0,.7)]">{text}</p>
            <Button asChild className={cn("mt-3 h-12 px-10 uppercase font-futura font-semibold", styles.hoverBtn1)}>
              <a href="#san-pham">Mua ngay</a>
            </Button>
          </div>
        </div>
      </div>

      {highlights.length > 0 && (
        <section className="container my-12">
          <TitleSection title="Hàng mới về" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {highlights.map((product, index) => (
              <Link
                key={product.id}
                href={product.href}
                className={cn(
                  "flex flex-col justify-between rounded-lg h-[300px] p-4 text-white",
                  GRADIENTS[index % GRADIENTS.length],
                  styles.animationHover3
                )}
              >
                <img src={assetUrl(product.avatarURL)} alt={product.name} className="h-[205px] w-full rounded-md object-cover" />
                <span className="relative z-20">
                  <span className="block font-futura font-semibold">{product.name}</span>
                  <span className="block font-futura text-sm">{formatVnd(product.finalPrice)}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {bestSellers.length > 0 && (
        <section className="container my-12">
          <TitleSection title="Sản phẩm bán chạy" />
          <div className="flex flex-col md:flex-row gap-6">
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
              {bestSellers.map((product) => (
                <Link key={product.id} href={product.href} className="group">
                  <img
                    src={assetUrl(product.avatarURL)}
                    alt={product.name}
                    className="w-full h-[180px] object-cover rounded-md group-hover:opacity-90"
                  />
                  <p className="font-futura font-semibold mt-2 group-hover:text-primary">{product.name}</p>
                  <p className="font-futura text-sm">
                    {formatVnd(product.finalPrice)}
                    {product.discount > 0 && (
                      <span className="ml-2 line-through text-gray">{formatVnd(product.price)}</span>
                    )}
                  </p>
                </Link>
              ))}
            </div>
            <div className={cn("md:w-1/2 min-h-[320px]", styles.animationHover4)}>
              <img
                src={assetUrl("/images/site/banner-running.webp")}
                alt="Giày chạy bộ Wonders"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30" />
              <div className="absolute bottom-8 left-8 right-8 z-10 text-white">
                <h3 className="font-futura text-2xl font-bold">Góc chạy bộ</h3>
                <p className="font-futura text-lg mt-1">Đệm êm, thân lưới thoáng cho từng cây số.</p>
                <Button asChild variant="outline" size="lg" className="mt-4 bg-transparent text-white border-2 border-white hover:bg-primary hover:text-white">
                  <Link href={`/tim-kiem?q=${encodeURIComponent("chạy bộ")}`}>Xem giày chạy bộ</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default GenderHero;
