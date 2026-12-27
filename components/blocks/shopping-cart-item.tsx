"use client";
import Link from "next/link";
import QtyChange from "@/components/blocks/qty-change";
import { assetUrl, formatVnd } from "@/lib/format";
import { CartLine, MAX_PER_LINE, useCart } from "@/store/cart";
import { variantLabel } from "@/lib/shop-types";

interface Props {
  line: CartLine;
  /** Gọi khi khách bấm sang trang sản phẩm (để đóng ngăn kéo) */
  onNavigate?: () => void;
}

const ShoppingCartItem: React.FC<Props> = ({ line, onNavigate }) => {
  const setQuantity = useCart((s) => s.setQuantity);
  const remove = useCart((s) => s.remove);
  const max = Math.min(line.stock, MAX_PER_LINE);
  const label = `${line.name} ${variantLabel(line.colorName, line.size)}`;

  return (
    <li className="flex w-full gap-4 border-b border-borderLine py-4">
      <Link href={line.href} onClick={onNavigate} className="shrink-0">
        <img src={assetUrl(line.image)} alt={`${line.name} màu ${line.colorName}`} className="h-28 w-24 rounded-sm object-cover sm:h-32 sm:w-28" />
      </Link>
      <div className="flex min-w-0 grow flex-col justify-between gap-2">
        <div>
          <Link href={line.href} onClick={onNavigate} className="font-semibold hover:text-primary">
            {line.name}
          </Link>
          <p className="text-sm text-gray">
            {variantLabel(line.colorName, line.size)}
          </p>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm">
            <span className="font-semibold">{formatVnd(line.finalPrice)}</span>
            {line.discount > 0 && (
              <>
                <span className="text-gray line-through">{formatVnd(line.price)}</span>
                <span className="text-destructive">-{line.discount}%</span>
              </>
            )}
          </p>
          {line.quantity >= max && (
            <p className="text-xs text-gray">{line.stock <= MAX_PER_LINE ? `Chỉ còn ${line.stock} sản phẩm` : `Tối đa ${MAX_PER_LINE} sản phẩm mỗi loại`}</p>
          )}
        </div>
        <div className="flex items-center justify-between gap-2">
          <QtyChange value={line.quantity} max={max} label={label} onChange={(q) => setQuantity(line.productId, line.size, q)} />
          <button type="button" className="text-sm underline underline-offset-4 hover:text-destructive" onClick={() => remove(line.productId, line.size)} aria-label={`Xoá ${label} khỏi giỏ`}>
            Xoá
          </button>
        </div>
      </div>
    </li>
  );
};

export default ShoppingCartItem;
