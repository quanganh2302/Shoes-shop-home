// Đọc sản phẩm cho trang bán hàng. Chỉ dùng ở server.
import { Prisma } from "@prisma/client";
import prismadb from "@/lib/prismadb";
import { slugify } from "@/lib/format";
import { ShopProduct } from "@/lib/shop-types";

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
  /** Tên giới tính trong database: "Nam" | "Nữ" | "Trẻ em" */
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
  const siblings = codes.length
    ? await prismadb.product.findMany({
        where: { modelCode: { in: codes }, isArchived: false },
        select: { id: true, modelCode: true, avatarURL: true, Color: true, category: { select: { slug: true } } },
        orderBy: { SKU: "asc" },
      })
    : [];

  let products = rows.map((row): ShopProduct => {
    const price = Number(row.price);
    const discount = activeDiscount(row.Promotion);
    const sizes = row.productItem
      .map((i) => ({ size: i.sizeValue, stock: Number(i.qty_in_stoke) }))
      .sort((a, b) => Number(a.size) - Number(b.size));
    const group = row.modelCode ? siblings.filter((s) => s.modelCode === row.modelCode) : [row];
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
      isFeatured: row.isFeatured,
      createdAt: row.createdAt.toISOString(),
      variants: group.map((g) => ({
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
