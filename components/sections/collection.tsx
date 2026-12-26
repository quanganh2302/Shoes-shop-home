import Link from "next/link";
import styles from "@/app/main.module.scss";
import textStyle from "@/lib/styles";
import { assetUrl } from "@/lib/format";
import { cn } from "@/lib/utils";
import TitleSection from "../blocks/title-section";

const background = (name: string) => ({
  backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${assetUrl(`/images/site/${name}.webp`)})`,
});

const tile = cn(
  "bg-center bg-cover bg-no-repeat w-full h-[360px] sm:h-[240px] xl:h-[300px] 2xl:h-[380px] flex items-center justify-center text-center text-white uppercase",
  styles.animationHover2
);

const Collection = ({ className }: { className?: string }) => (
  <div className={className}>
    <div className={styles.container}>
      <TitleSection title="Bộ sưu tập mới" />
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <Link
          href="/hang-moi"
          style={background("collection-1")}
          className={cn(tile, "sm:col-span-2 sm:row-span-2 sm:!h-full flex-col gap-6")}
        >
          <span className={textStyle.h1}>
            Hàng <br /> mới về
          </span>
          <span className={cn("bg-background text-foreground rounded-md px-6 py-2", textStyle.textButton)}>Mua ngay</span>
        </Link>
        <Link href="/khuyen-mai" style={background("collection-2")} className={cn(tile, "sm:col-span-2")}>
          <span className={textStyle.h2}>Đang giảm giá</span>
        </Link>
        <Link href="/tat-ca" style={background("collection-3")} className={tile}>
          <span className={textStyle.h3}>Tất cả mẫu</span>
        </Link>
        <Link href="/blogs" style={background("collection-4")} className={tile}>
          <span className={textStyle.h3}>Cẩm nang</span>
        </Link>
      </div>
    </div>
  </div>
);

export default Collection;
