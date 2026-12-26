"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { assetUrl, formatVnd } from "@/lib/format";
import { api } from "@/lib/http";
import { ShopProduct } from "@/lib/shop-types";
import { cn } from "@/lib/utils";

interface Props {
  className?: string;
  autoFocus?: boolean;
  /** Gọi khi khách đã chọn hoặc gửi tìm kiếm, hoặc bấm Escape */
  onDone?: () => void;
}

const SearchBox = ({ className, autoFocus, onDone }: Props) => {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [found, setFound] = useState<{ q: string; products: ShopProduct[] } | null>(null);
  const q = query.trim();

  useEffect(() => {
    if (!q) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      const products = await api<ShopProduct[]>(`/shop/products?q=${encodeURIComponent(q)}`).catch(() => []);
      if (!cancelled) setFound({ q, products });
    }, 300);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [q]);

  const done = () => {
    setOpen(false);
    setQuery("");
    onDone?.();
  };

  return (
    <form
      role="search"
      className={cn("relative", className)}
      onSubmit={(event) => {
        event.preventDefault();
        if (!q) return;
        router.push(`/tim-kiem?q=${encodeURIComponent(q)}`);
        done();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        setOpen(false);
        onDone?.();
      }}
    >
      <div className="flex items-center bg-bgInput rounded-sm pr-2">
        <input
          type="search"
          value={query}
          autoFocus={autoFocus}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Tìm kiếm sản phẩm"
          aria-label="Tìm sản phẩm"
          className="grow min-w-0 bg-transparent px-3 py-2 font-futura text-base outline-none"
        />
        <button type="submit" aria-label="Tìm kiếm">
          <Search className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>
      {open && q && found?.q === q && (
        <div className="absolute right-0 left-0 xl:left-auto xl:w-[360px] top-full mt-2 z-50 bg-background border border-borderLine rounded-md shadow-navMobile max-h-[60vh] overflow-auto">
          {found.products.map((product) => (
            <Link key={product.id} href={product.href} onClick={done} className="flex gap-3 p-3 hover:bg-primary-primary50">
              <img src={assetUrl(product.avatarURL)} alt="" className="w-14 h-14 object-cover rounded" />
              <span className="font-futura text-sm">
                <span className="block font-semibold">{product.name}</span>
                <span className="block text-gray">{product.color.name}</span>
                <span className="block">{formatVnd(product.finalPrice)}</span>
              </span>
            </Link>
          ))}
          {found.products.length === 0 && <p className="p-3 font-futura text-sm text-gray">Không tìm thấy sản phẩm phù hợp.</p>}
        </div>
      )}
    </form>
  );
};

export default SearchBox;
