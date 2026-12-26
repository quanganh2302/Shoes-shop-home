import Link from "next/link";
import styles from "@/app/main.module.scss";
import textStyle from "@/lib/styles";
import { assetUrl } from "@/lib/format";
import { cn } from "@/lib/utils";
import TitleSection from "../blocks/title-section";

const TILES = [
  { image: "trending-1", title: "Chạy xa hơn", action: "Mua giày nam", href: "/nam" },
  { image: "trending-2", title: "Xuống phố thật nhẹ", action: "Mua giày nữ", href: "/nu" },
  { image: "trending-3", title: "Vui chơi không mỏi", action: "Mua giày trẻ em", href: "/tre-em" },
];

const Trending = ({ className }: { className?: string }) => (
  <div className={className}>
    <div className={styles.container}>
      <TitleSection title="Xu hướng" className="pb-8" />
      <div className="w-full flex flex-col sm:flex-row gap-4 sm:gap-2 px-4 md:p-0">
        {TILES.map((tile) => (
          <Link key={tile.href} href={tile.href} className="group sm:w-1/3 w-full">
            <div
              style={{ backgroundImage: `url(${assetUrl(`/images/site/${tile.image}.webp`)})` }}
              className={cn(
                "w-full xl:h-[490px] sm:h-[280px] h-[380px] bg-cover bg-center overflow-hidden",
                styles.animationHover1
              )}
            />
            <div className="flex flex-col items-center text-center mt-4">
              <p className={cn("mb-1", textStyle.h3)}>{tile.title}</p>
              <p className={cn("uppercase", textStyle.base, styles.underlineTrans)}>{tile.action}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </div>
);

export default Trending;
