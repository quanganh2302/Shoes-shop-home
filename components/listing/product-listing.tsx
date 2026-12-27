"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, SlidersHorizontal, X } from "lucide-react";
import { ProductColorsProvider } from "@/components/blocks/product-card/product-colors";
import ProductCard from "@/components/blocks/product-card/product-card";
import PageBreadcrumb, { Crumb } from "@/components/layout/page-breadcrumb";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { formatVnd } from "@/lib/format";
import { ACCESSORIES, ShopProduct } from "@/lib/shop-types";
import { cn } from "@/lib/utils";
import FilterPanel from "./filter-panel";
import { EMPTY_FILTER, facetsOf, FilterState, filterProducts, groupColors, ListKey, SortKey, SORTS, toggleValue } from "./filter";

interface Props {
  title: string;
  products: ShopProduct[];
  categories?: { name: string; slug: string }[];
  breadcrumb: Crumb[];
}

const PAGE_SIZES = [12, 24, 48];
const GROUP_FROM = 6;
const LIST_KEYS: ListKey[] = ["types", "brands", "colors", "sizes", "collections"];
const soft = "font-futura text-base bg-primary-primary50 border-none hover:bg-primary-primary200 text-foreground";

const ProductListing = ({ title, products, categories, breadcrumb }: Props) => {
  const [filter, setFilter] = useState<FilterState>(EMPTY_FILTER);
  const [sort, setSort] = useState<SortKey>("newest");
  const [perPage, setPerPage] = useState(12);
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  const facets = useMemo(() => facetsOf(products), [products]);
  // Đủ nhiều mẫu thì mỗi mẫu một thẻ (đổi màu ngay trên thẻ); ít mẫu thì mỗi màu một thẻ cho đỡ trống.
  const grouped = useMemo(() => groupColors(products).length >= GROUP_FROM, [products]);
  const results = useMemo(() => {
    const found = filterProducts(products, filter, sort);
    return grouped ? groupColors(found) : found;
  }, [products, filter, sort, grouped]);

  const pages = Math.max(1, Math.ceil(results.length / perPage));
  const current = Math.min(page, pages);
  const visible = results.slice((current - 1) * perPage, current * perPage);

  const changeFilter = (next: FilterState) => {
    setFilter(next);
    setPage(1);
  };
  const goTo = (next: number) => {
    setPage(next);
    top.current?.scrollIntoView({ behavior: "smooth" });
  };

  const chips = [
    ...LIST_KEYS.flatMap((key) =>
      filter[key].map((value) => ({
        id: `${key}-${value}`,
        label: key === "sizes" ? `Size ${value}` : value,
        remove: () => changeFilter(toggleValue(filter, key, value)),
      }))
    ),
    ...(filter.price
      ? [{
          id: "price",
          label: `${formatVnd(filter.price[0])} - ${formatVnd(filter.price[1])}`,
          remove: () => changeFilter({ ...filter, price: null }),
        }]
      : []),
  ];

  const unit = grouped ? (products.some((p) => p.gender === ACCESSORIES) ? "mẫu" : "mẫu giày") : "sản phẩm";

  return (
    <ProductColorsProvider products={products}>
    <div ref={top} className="container py-4 scroll-mt-28">
      <PageBreadcrumb items={breadcrumb} />
      <div className="flex flex-wrap items-end justify-between gap-4 mt-4">
        <div>
          <h1 className="font-futura font-semibold md:text-[40px] text-[32px] leading-tight">{title}</h1>
          <p className="font-futura text-sm text-gray" aria-live="polite">{results.length} {unit}</p>
        </div>
        <div className="flex items-center gap-2">
          <Select
            value={sort}
            onValueChange={(value) => {
              setSort(value as SortKey);
              setPage(1);
            }}
          >
            <SelectTrigger className={cn(soft, "w-[190px]")} aria-label="Sắp xếp">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-primary-primary50">
              {SORTS.map((option) => (
                <SelectItem key={option.value} value={option.value} className="focus:bg-primary-primary200">
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button onClick={() => setOpen(true)} className={cn(soft, "lg:hidden")}>
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            Bộ lọc
          </Button>
        </div>
      </div>

      {categories && categories.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/${category.slug}`}
              className="font-futura text-sm font-semibold border border-borderLine rounded-full px-4 py-1.5 hover:border-primary hover:text-primary"
            >
              {category.name}
            </Link>
          ))}
        </div>
      )}

      <div className="mt-6 lg:grid lg:grid-cols-[230px_minmax(0,1fr)] lg:items-start lg:gap-8">
      <aside aria-label="Bộ lọc" className="hidden lg:sticky lg:top-24 lg:block lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-2">
        <p className="border-b border-borderLine pb-3 font-futura text-lg font-bold">Bộ lọc</p>
        <FilterPanel facets={facets} filter={filter} onChange={changeFilter} />
      </aside>
      <div className="min-w-0">
      {chips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {chips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={chip.remove}
              aria-label={`Bỏ lọc ${chip.label}`}
              className="flex items-center gap-1 font-futura text-sm border border-primary-primary200 rounded-md ps-3 pe-2 py-1 hover:bg-primary-primary50"
            >
              {chip.label}
              <X className="w-4 h-4" />
            </button>
          ))}
          <button type="button" onClick={() => changeFilter(EMPTY_FILTER)} className="font-futura text-sm font-semibold text-destructive underline ml-2">
            Xoá bộ lọc
          </button>
        </div>
      )}

      {visible.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-x-3 gap-y-6">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="font-futura text-xl font-semibold">Không tìm thấy sản phẩm phù hợp</p>
          <p className="font-futura text-gray mt-2">
            {products.length ? "Vui lòng bỏ bớt điều kiện lọc." : "Vui lòng thử từ khoá khác hoặc xem tất cả sản phẩm."}
          </p>
          <div className="mt-6">
            {products.length ? (
              <Button onClick={() => changeFilter(EMPTY_FILTER)}>Xoá bộ lọc</Button>
            ) : (
              <Button asChild>
                <Link href="/tat-ca">Xem tất cả sản phẩm</Link>
              </Button>
            )}
          </div>
        </div>
      )}

      {results.length > PAGE_SIZES[0] && (
        <div className="flex flex-wrap items-center justify-end gap-6 py-10">
          <Select
            value={String(perPage)}
            onValueChange={(value) => {
              setPerPage(Number(value));
              setPage(1);
            }}
          >
            <SelectTrigger className={cn(soft, "w-[190px]")} aria-label="Số sản phẩm mỗi trang">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-primary-primary50">
              {PAGE_SIZES.map((size) => (
                <SelectItem key={size} value={String(size)} className="focus:bg-primary-primary200">
                  {size} mỗi trang
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <nav aria-label="Phân trang" className="flex items-center gap-1">
            <Button variant="ghost" size="sm" disabled={current === 1} onClick={() => goTo(current - 1)} aria-label="Trang trước">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <Button
                key={n}
                size="sm"
                variant={n === current ? "default" : "ghost"}
                aria-current={n === current ? "page" : undefined}
                onClick={() => goTo(n)}
              >
                {n}
              </Button>
            ))}
            <Button variant="ghost" size="sm" disabled={current === pages} onClick={() => goTo(current + 1)} aria-label="Trang sau">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </nav>
        </div>
      )}

      </div>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent className="w-full sm:max-w-md flex flex-col p-0" aria-describedby={undefined}>
          <div className="flex items-center justify-between px-6 py-4 border-b border-borderLine">
            <SheetTitle className="font-futura text-2xl">Bộ lọc</SheetTitle>
            <button type="button" onClick={() => setOpen(false)} aria-label="Đóng bộ lọc">
              <X />
            </button>
          </div>
          <div className="grow overflow-auto px-6">
            <FilterPanel facets={facets} filter={filter} onChange={changeFilter} />
          </div>
          <div className="flex gap-3 px-6 py-4 border-t border-borderLine">
            <Button variant="outline" className="grow" onClick={() => changeFilter(EMPTY_FILTER)}>
              Xoá bộ lọc
            </Button>
            <Button className="grow" onClick={() => setOpen(false)}>
              Xem {results.length} {unit}
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
    </ProductColorsProvider>
  );
};

export default ProductListing;
