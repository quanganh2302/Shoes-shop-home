"use client";

import { cn } from "@/lib/utils";
import { assetUrl } from "@/lib/format";
import { ShopVariant } from "@/lib/shop-types";

interface ButtonPickedColorProps {
  variant: ShopVariant;
  selected: boolean;
  onPick: () => void;
  className?: string;
}

/** Ô chọn màu: ảnh thu nhỏ của mẫu kèm tên màu. */
const ButtonPickedColor: React.FC<ButtonPickedColorProps> = ({ variant, selected, onPick, className }) => (
  <button
    type="button"
    onClick={onPick}
    aria-pressed={selected}
    aria-label={`Màu ${variant.colorName}`}
    className={cn(
      "w-[5.5rem] rounded-md border-2 p-1 text-center transition-colors",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
      selected ? "border-primary ring-1 ring-primary" : "border-borderLine hover:border-primary/50",
      className
    )}
  >
    <img src={assetUrl(variant.avatarURL)} alt="" className="aspect-square w-full rounded object-cover" />
    <span className="mt-1 flex items-center justify-center gap-1 text-xs">
      <span className="h-2.5 w-2.5 shrink-0 rounded-full border" style={{ backgroundColor: variant.colorValue }} />
      <span className="leading-tight">{variant.colorName}</span>
    </span>
  </button>
);

export default ButtonPickedColor;
