// Đọc sản phẩm cho trang bán hàng. Chỉ dùng ở server.
import { Prisma } from "@prisma/client";
import prismadb from "@/lib/prismadb";
import { slugify } from "@/lib/format";
import { bySize, ShopProduct } from "@/lib/shop-types";

const include = {
  category: true,
  Brand: true,
  Style: true,
  Color: true,
  Promotion: true,
  productItem: true,
  ProductAndCollection: { include: { Collection: true } },
} satisfies Prisma.ProductInclude;

type Row = Prisma.ProductGetPayload<{ include: typeof include }>;

export const activeDiscount = (promotion: Row["Promotion"], now = new Date()) =>
  promotion && promotion.startDate <= now && promotion.endDate >= now
    ? Number(promotion.discountRate)
    : 0;

export const discounted = (price: number, discount: number) =>
  Math.round((price * (100 - discount)) / 100 / 1000) * 1000;

const hrefOf = (row: { id: string; category: { slug: string } }) => `/${row.category.slug}/${row.id}`;

export interface ProductQuery {
  ids?: string[];
  categorySlug?: string;
  /** Tên nhóm hàng trong database: "Nam" | "Nữ" | "Trẻ em" | "Phụ kiện" */
  gender?: string;
  featured?: boolean;
  onSale?: boolean;
  search?: string;
  take?: number;
}

export async function getShopProducts(query: ProductQuery = {}): Promise<ShopProduct[]> {
  const rows = await prismadb.product.findMany({
    where: {
      isArchived: false,
      id: query.ids ? { in: query.ids } : undefined,
      isFeatured: query.featured || undefined,
      category: { slug: query.categorySlug, genderName: query.gender },
    },
    include,
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
  });

  const codes = Array.from(new Set(rows.flatMap((r) => (r.modelCode ? [r.modelCode] : []))));
  const sameModel = { OR: [{ modelCode: { in: codes } }, { id: { in: rows.map((r) => r.id) } }] };
  const [siblings, soldRows, ratingRows] = await Promise.all([
    codes.length
      ? prismadb.product.findMany({
          where: { modelCode: { in: codes } },
          select: { id: true, modelCode: true, avatarURL: true, isArchived: true, Color: true, category: { select: { slug: true } } },
          orderBy: { SKU: "asc" },
        })
      : [],
    prismadb.orderItem.groupBy({
      by: ["productId"],
      where: { Product: sameModel, Order: { status: { not: "CANCELLED" } } },
      _sum: { quantity: true },
    }),
    prismadb.review.groupBy({
      by: ["productId"],
      where: { Product: sameModel, status: "APPROVED" },
      _sum: { rating: true },
      _count: { _all: true },
    }),
  ]);

  let products = rows.map((row): ShopProduct => {
    const price = Number(row.price);
    const discount = activeDiscount(row.Promotion);
    const sizes = row.productItem
      .map((i) => ({ size: i.sizeValue, stock: Number(i.qty_in_stoke) }))
      .sort((a, b) => bySize(a.size, b.size));
    const group = row.modelCode ? siblings.filter((s) => s.modelCode === row.modelCode) : [{ ...row, isArchived: false }];
    const ids = group.map((g) => g.id);
    const ratings = ratingRows.filter((r) => ids.includes(r.productId));
    const count = ratings.reduce((n, r) => n + r._count._all, 0);
    return {
      id: row.id,
      href: hrefOf(row),
      name: row.name,
      description: row.description,
      modelCode: row.modelCode,
      sku: row.SKU,
      images: row.images,
      avatarURL: row.avatarURL,
      price,
      finalPrice: discount ? discounted(price, discount) : price,
      discount,
      promotion: discount ? { name: row.Promotion!.name, endsAt: row.Promotion!.endDate.toISOString() } : null,
      category: { name: row.category.name, slug: row.category.slug },
      gender: row.category.genderName,
      brand: row.Brand.name,
      style: row.Style.name,
      color: { name: row.Color.name, value: row.Color.value },
      collections: row.ProductAndCollection.map((c) => c.Collection.name),
      sizes,
      inStock: sizes.some((s) => s.stock > 0),
      sold: soldRows.filter((r) => ids.includes(r.productId!)).reduce((n, r) => n + (r._sum.quantity ?? 0), 0),
      rating: { count, average: count ? Math.round((ratings.reduce((n, r) => n + (r._sum.rating ?? 0), 0) / count) * 10) / 10 : 0 },
      isFeatured: row.isFeatured,
      createdAt: row.createdAt.toISOString(),
      variants: group.filter((g) => !g.isArchived).map((g) => ({
        id: g.id,
        href: hrefOf(g),
        colorName: g.Color.name,
        colorValue: g.Color.value,
        avatarURL: g.avatarURL,
      })),
    };
  });

  if (query.onSale) products = products.filter((p) => p.discount > 0);
  if (query.search) {
    // Tìm không dấu trong bộ nhớ: đủ cho catalog demo vài chục sản phẩm.
    const words = slugify(query.search).split("-").filter(Boolean);
    products = products.filter((p) => {
      const text = slugify([p.name, p.brand, p.style, p.color.name, p.category.name, p.gender, p.sku].join(" "));
      return words.every((w) => text.includes(w));
    });
  }
  return query.take ? products.slice(0, query.take) : products;
}

export const getShopProduct = async (id: string) => (await getShopProducts({ ids: [id] }))[0] ?? null;

export const getShopCategories = () =>
  prismadb.category.findMany({
    select: { id: true, name: true, slug: true, genderName: true },
    orderBy: { name: "asc" },
  });

export const modelOf = (p: ShopProduct) => p.modelCode ?? p.id;

/** Mỗi mẫu giày chỉ giữ màu đứng đầu danh sách. */
export const oneColorEach = (products: ShopProduct[]) =>
  products.filter((p, i) => products.findIndex((x) => modelOf(x) === modelOf(p)) === i);

/** Mẫu bán chạy chưa có trong giỏ, mỗi mẫu một màu. */
export async function getSuggestions(cartIds: string[]) {
  const products = await getShopProducts();
  const inCart = products.filter((p) => cartIds.includes(p.id)).map(modelOf);
  return oneColorEach(products.filter((p) => p.inStock && !inCart.includes(modelOf(p)))).sort((a, b) => b.sold - a.sold);
}
