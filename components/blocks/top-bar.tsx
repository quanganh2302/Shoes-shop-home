import Link from "next/link";
import { formatVnd } from "@/lib/format";
import { FREE_SHIP_FROM } from "@/lib/shop-types";

const TopBar = () => (
  <div className="w-full h-10 flex items-center justify-center bg-primary gap-2 px-2 font-futura text-white whitespace-nowrap">
    <p className="text-xs sm:text-sm uppercase truncate">Miễn phí vận chuyển cho đơn từ {formatVnd(FREE_SHIP_FROM)}</p>
    <Link href="/tat-ca" className="text-xs sm:text-sm font-semibold underline">Mua ngay</Link>
  </div>
);

export default TopBar;
