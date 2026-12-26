"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { formatVnd } from "@/lib/format";
import { FREE_SHIP_FROM } from "@/lib/shop-types";
import { useAutoAdvance } from "@/components/ui/use-auto-advance";

const TopBar = ({ topDiscount }: { topDiscount: number }) => {
  const messages = [
    { text: `Miễn phí vận chuyển cho đơn từ ${formatVnd(FREE_SHIP_FROM)}`, action: "Mua ngay", href: "/tat-ca" },
    ...(topDiscount > 0 ? [{ text: `Đang giảm đến ${topDiscount}%`, action: "Xem khuyến mãi", href: "/khuyen-mai" }] : []),
    { text: "Đổi size trong 7 ngày", action: "Hàng mới về", href: "/hang-moi" },
  ];
  const [index, setIndex] = useState(0);
  const { holdProps } = useAutoAdvance(useCallback(() => setIndex((i) => i + 1), []), 4500);
  const { text, action, href } = messages[index % messages.length];

  return (
    <div {...holdProps} className="w-full h-10 overflow-hidden bg-primary px-2 font-futura text-white">
      <div
        key={index}
        className="flex h-full items-center justify-center gap-2 whitespace-nowrap motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-500"
      >
        <p className="text-xs sm:text-sm uppercase truncate">{text}</p>
        <Link href={href} className="text-xs sm:text-sm font-semibold underline">{action}</Link>
      </div>
    </div>
  );
};

export default TopBar;
