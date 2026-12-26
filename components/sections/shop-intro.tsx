import Link from "next/link";
import { PackageSearch, RotateCcw, Truck, Wallet } from "lucide-react";
import { assetUrl, formatVnd } from "@/lib/format";
import { FREE_SHIP_FROM } from "@/lib/shop-types";

const BENEFITS = [
  { icon: Truck, title: "Miễn phí vận chuyển", text: `Đơn từ ${formatVnd(FREE_SHIP_FROM)}` },
  { icon: Wallet, title: "Thanh toán khi nhận", text: "Hoặc chuyển khoản" },
  { icon: RotateCcw, title: "Đổi size 7 ngày", text: "Giày chưa sử dụng" },
  { icon: PackageSearch, title: "Tra cứu đơn hàng", text: "Không cần tài khoản", href: "/order-lookup" },
];

interface Props {
  categories: { name: string; slug: string; image: string }[];
}

/** Dải quyền lợi và danh mục ngay dưới banner. */
const ShopIntro = ({ categories }: Props) => (
  <>
    <ul className="grid grid-cols-2 gap-x-3 gap-y-4 border-b border-borderLine px-3 py-5 font-futura sm:px-8 lg:grid-cols-4">
      {BENEFITS.map(({ icon: Icon, title, text, href }) => (
        <li key={title} className="flex items-center gap-3 lg:justify-center">
          <Icon className="h-6 w-6 shrink-0 text-primary sm:h-7 sm:w-7" aria-hidden />
          <div className="min-w-0">
            <p className="text-sm font-semibold sm:text-base">
              {href ? <Link href={href} className="underline-offset-4 hover:underline">{title}</Link> : title}
            </p>
            <p className="text-xs text-muted-foreground sm:text-sm">{text}</p>
          </div>
        </li>
      ))}
    </ul>
    <nav aria-label="Danh mục sản phẩm" className="no-scrollbar overflow-x-auto px-3 pt-8 sm:px-8">
      <ul className="mx-auto flex w-max gap-4 sm:gap-10">
        {categories.map((c) => (
          <li key={c.slug}>
            <Link href={`/${c.slug}`} className="group block w-24 text-center font-futura sm:w-32">
              <span className="mx-auto block h-20 w-20 overflow-hidden rounded-full border border-borderLine transition-colors group-hover:border-primary sm:h-28 sm:w-28">
                <img src={assetUrl(c.image)} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </span>
              <span className="mt-2 block text-sm font-semibold group-hover:text-primary">{c.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  </>
);

export default ShopIntro;
