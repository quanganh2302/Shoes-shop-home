// Lọc và sắp xếp danh sách sản phẩm: hàm thuần, không sửa dữ liệu đầu vào.
import { bySize, ONE_SIZE, ShopProduct } from "@/lib/shop-types";

export const SORTS = [
  { value: "newest", label: "Mới nhất" },
  { value: "sold", label: "Bán chạy" },
  { value: "price-asc", label: "Giá: Thấp đến cao" },
  { value: "price-desc", label: "Giá: Cao đến thấp" },
  { value: "discount", label: "Giảm giá nhiều nhất" },
] as const;

export type SortKey = (typeof SORTS)[number]["value"];
export type ListKey = "types" | "brands" | "colors" | "sizes" | "collections";
export const PRICE_STEP = 50_000;

export type FilterState = Readonly<Record<ListKey, readonly string[]>> & {
  readonly price: readonly [number, number] | null;
};

export const EMPTY_FILTER: FilterState = {
  types: [], brands: [], colors: [], sizes: [], collections: [], price: null,
};

export const toggleValue = (state: FilterState, key: ListKey, value: string): FilterState => ({
  ...state,
  [key]: state[key].includes(value) ? state[key].filter((v) => v !== value) : [...state[key], value],
});

const anyOf = (selected: readonly string[], values: string[]) =>
  selected.length === 0 || values.some((v) => selected.includes(v));

const compare: Record<SortKey, (a: ShopProduct, b: ShopProduct) => number> = {
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  sold: (a, b) => b.sold - a.sold,
  "price-asc": (a, b) => a.finalPrice - b.finalPrice,
  "price-desc": (a, b) => b.finalPrice - a.finalPrice,
  discount: (a, b) => b.discount - a.discount,
};

export function filterProducts(products: ShopProduct[], f: FilterState, sort: SortKey): ShopProduct[] {
  return products
    .filter(
      (p) =>
        anyOf(f.types, [p.category.name]) &&
        anyOf(f.brands, [p.brand]) &&
        anyOf(f.colors, [p.color.name]) &&
        anyOf(f.sizes, p.sizes.filter((s) => s.stock > 0).map((s) => s.size)) &&
        anyOf(f.collections, p.collections) &&
        (!f.price || (p.finalPrice >= f.price[0] && p.finalPrice <= f.price[1]))
    )
    .sort(compare[sort]);
}

/** Mỗi mẫu giữ màu đứng đầu: khi đang lọc màu thì đó là màu khớp bộ lọc. */
export const groupColors = (products: ShopProduct[]) => {
  const seen = new Set<string>();
  return products.filter((p) => {
    const model = p.modelCode ?? p.id;
    return !seen.has(model) && !!seen.add(model);
  });
};

const unique = (values: string[]) => Array.from(new Set(values));
const byName = (a: string, b: string) => a.localeCompare(b, "vi");

/** Mọi lựa chọn trong bộ lọc đều lấy từ chính danh sách sản phẩm. */
export function facetsOf(products: ShopProduct[]) {
  const prices = products.map((p) => p.finalPrice);
  return {
    types: unique(products.map((p) => p.category.name)).sort(byName),
    brands: unique(products.map((p) => p.brand)).sort(byName),
    colors: Array.from(new Map(products.map((p) => [p.color.name, p.color.value] as const))),
    sizes: unique(products.flatMap((p) => p.sizes.map((s) => s.size))).filter((s) => s !== ONE_SIZE).sort(bySize),
    collections: unique(products.flatMap((p) => p.collections)).sort(byName),
    price: (prices.length
      ? [
          Math.floor(Math.min(...prices) / PRICE_STEP) * PRICE_STEP,
          Math.ceil(Math.max(...prices) / PRICE_STEP) * PRICE_STEP,
        ]
      : [0, 0]) as [number, number],
  };
}
