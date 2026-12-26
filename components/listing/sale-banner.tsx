import Countdown from "@/components/blocks/countdown";
import { ShopProduct } from "@/lib/shop-types";

/** Các chương trình đang chạy trên trang Khuyến mãi, sắp hết hạn đứng trước. */
const SaleBanner = ({ products }: { products: ShopProduct[] }) => {
  const programs = Array.from(new Map(products.map((p) => [`${p.promotion?.name}|${p.discount}`, p])).values())
    .filter((p) => p.promotion)
    .sort((a, b) => a.promotion!.endsAt.localeCompare(b.promotion!.endsAt));
  if (!programs.length) return null;

  return (
    <ul className="container grid gap-3 pt-4 font-futura md:grid-cols-2">
      {programs.map(({ promotion, discount }) => (
        <li key={`${promotion!.name}|${discount}`} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-lg bg-primary-primary50 p-4 sm:p-5">
          <p>
            <span className="block text-3xl font-bold text-destructive">Giảm {discount}%</span>
            <span className="font-semibold">{promotion!.name}</span>
          </p>
          <Countdown endsAt={promotion!.endsAt} />
        </li>
      ))}
    </ul>
  );
};

export default SaleBanner;
