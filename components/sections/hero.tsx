import Link from "next/link";
import styles from "@/app/main.module.scss";
import { Button } from "@/components/ui/button";
import { assetUrl } from "@/lib/format";
import { cn } from "@/lib/utils";

const Hero = ({ className }: { className?: string }) => (
  <div
    style={{ backgroundImage: `url(${assetUrl("/images/site/hero.webp")})` }}
    className={cn("relative w-full md:h-screen h-[60vh] min-h-[420px] bg-center bg-cover bg-no-repeat bg-primary", className)}
  >
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
    <div className="absolute left-4 sm:left-12 bottom-10 sm:bottom-16 max-w-[520px] pr-4 text-white">
      <h1 className="font-futura font-bold text-4xl sm:text-6xl">Bước nhẹ mỗi ngày</h1>
      <p className="font-futura text-lg sm:text-xl mt-3">Giày êm chân cho đường chạy, phố đi bộ và sân trường.</p>
      <Button
        asChild
        size="xl"
        className={cn("mt-5 uppercase font-futura font-semibold transition-all duration-300 hover:-translate-y-2", styles.gradient1)}
      >
        <Link href="/tat-ca">Mua ngay</Link>
      </Button>
    </div>
  </div>
);

export default Hero;
