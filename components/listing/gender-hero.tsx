import Link from "next/link";
import Stars from "@/components/blocks/stars";
import { assetUrl, formatVnd } from "@/lib/format";
import { ShopProduct } from "@/lib/shop-types";

interface Props {
  slogan: string;
  text: string;
  image: string;
  /** Bán chạy nhất trước */
  bestSellers: ShopProduct[];
}

const GenderHero = ({ slogan, text, image, bestSellers }: Props) => (
  <>
    <div className="relative h-[200px] overflow-hidden bg-black sm:h-[280px]">
      <img src={assetUrl(image)} alt="" className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 to-transparent" />
      <div className="absolute inset-y-0 left-0 flex max-w-[520px] flex-col justify-center px-4 font-futura text-white sm:px-8">
        <p className="text-3xl font-bold sm:text-5xl">{slogan}</p>
        <p className="mt-2 sm:text-lg">{text}</p>
      </div>
    </div>
    {bestSellers.length > 0 && (
      <section aria-label="Bán chạy" className="container pt-6">
        <h2 className="mb-3 font-futura text-lg font-bold uppercase text-primary">Bán chạy nhất</h2>
        <ol className="no-scrollbar flex gap-3 overflow-x-auto pb-1 sm:grid sm:grid-cols-2 lg:grid-cols-3">
          {bestSellers.map((p, i) => (
            <li key={p.id} className="w-[290px] shrink-0 sm:w-auto">
              <Link href={p.href} className="group flex items-center gap-3 rounded-lg border border-borderLine p-2 font-futura transition-colors hover:border-primary">
                <span className="w-6 text-center text-2xl font-bold text-primary">{i + 1}</span>
                <img src={assetUrl(p.avatarURL)} alt="" className="h-20 w-20 rounded-md object-cover" />
                <span className="min-w-0 text-sm">
                  <span className="block truncate text-base font-semibold group-hover:text-primary">{p.name}</span>
                  <span className="block">
                    <span className={p.discount ? "font-semibold text-destructive" : "font-semibold"}>{formatVnd(p.finalPrice)}</span>
                    {p.discount > 0 && <span className="ml-2 text-muted-foreground line-through">{formatVnd(p.price)}</span>}
                  </span>
                  <span className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                    {p.rating.count > 0 && <Stars value={p.rating.average} className="shrink-0" />}
                    <span className="whitespace-nowrap">Đã bán {p.sold}</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    )}
  </>
);

export default GenderHero;
