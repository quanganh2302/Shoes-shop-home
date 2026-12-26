"use client";

import { Search, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileControlProps {
  open: boolean;
  /** Số sản phẩm trong giỏ */
  count: number;
  onChange: () => void;
  onSearch: () => void;
  onChangeCart: () => void;
  className?: string;
}

const side = "flex items-center justify-center w-[60px] h-[50px] shadow-navMobile bg-background";

const MobileControl = ({ open, count, onChange, onSearch, onChangeCart, className }: MobileControlProps) => (
  <div className={cn("items-center justify-center fixed bottom-[80px] right-1/2 translate-x-1/2 z-50", className)}>
    <button type="button" aria-label="Tìm kiếm" onClick={onSearch} className={cn(side, "rounded-s-sm mr-[-1px]")}>
      <Search />
    </button>
    <button
      type="button"
      aria-label={open ? "Đóng menu" : "Mở menu"}
      aria-expanded={open}
      onClick={onChange}
      className={cn(
        "relative flex items-center justify-center w-[60px] h-[60px] shadow-navMobileCenter rounded-sm z-[60] transition-all duration-300",
        open ? "bg-primary" : "bg-background"
      )}
    >
      <span className={cn("hamburger block", open && "open")}>
        <span />
        <span />
        <span />
      </span>
    </button>
    <button type="button" aria-label="Giỏ hàng" onClick={onChangeCart} className={cn(side, "rounded-e-sm ml-[-1px]")}>
      <span className="relative">
        <ShoppingCart />
        {count > 0 && (
          <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 bg-primary text-white flex items-center justify-center text-[.7rem] font-futura rounded-full">
            {count}
          </span>
        )}
      </span>
    </button>
  </div>
);

export default MobileControl;
