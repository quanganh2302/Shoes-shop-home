"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ButtonSelectSizeProps {
  sizes: { size: string; stock: number }[];
  value?: string | null;
  onSelect: (size: string) => void;
  className?: string;
  buttonClassName?: string;
}

/** Lưới chọn size; size hết hàng bị khoá và gạch ngang. */
const ButtonSelectSize = forwardRef<HTMLDivElement, ButtonSelectSizeProps>(
  ({ sizes, value, onSelect, className, buttonClassName }, ref) => (
    <div ref={ref} role="group" aria-label="Chọn size" className={cn("grid grid-cols-4 gap-1.5", className)}>
      {sizes.map(({ size, stock }) => (
        <button
          key={size}
          type="button"
          disabled={stock < 1}
          aria-pressed={value === size}
          aria-label={stock < 1 ? `Size ${size}, đã hết hàng` : `Size ${size}`}
          onClick={() => onSelect(size)}
          className={cn(
            "h-10 rounded-md border bg-background text-sm font-semibold text-foreground transition-colors",
            "hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
            "disabled:cursor-not-allowed disabled:border-border disabled:bg-[#F5F5F5] disabled:text-muted-foreground disabled:line-through",
            value === size && "border-primary bg-primary text-primary-foreground",
            buttonClassName
          )}
        >
          {size}
        </button>
      ))}
    </div>
  )
);
ButtonSelectSize.displayName = "ButtonSelectSize";

export default ButtonSelectSize;
