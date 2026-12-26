import Link from "next/link";
import { assetUrl } from "@/lib/format";

const TILES = [
  { image: "trending-3", title: "Giày nam", href: "/nam" },
  { image: "collection-3", title: "Giày nữ", href: "/nu" },
  { image: "blog-4", title: "Giày trẻ em", href: "/tre-em" },
];

const Trending = ({ className }: { className?: string }) => (
  <section aria-label="Mua theo đối tượng" className={className}>
    <div className="grid grid-cols-3 gap-2 sm:gap-4">
      {TILES.map((tile) => (
        <Link key={tile.href} href={tile.href} className="group relative block h-[180px] overflow-hidden rounded-lg sm:h-[300px] xl:h-[360px]">
          <img
            src={assetUrl(`/images/site/${tile.image}.webp`)}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
          <span className="absolute inset-x-0 bottom-0 p-3 font-futura text-white sm:p-6">
            <span className="block text-base font-bold sm:text-3xl">{tile.title}</span>
            <span className="text-sm underline underline-offset-4 sm:text-base">Mua ngay</span>
          </span>
        </Link>
      ))}
    </div>
  </section>
);

export default Trending;
