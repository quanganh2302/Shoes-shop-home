// Dữ liệu trang chủ: mọi con số (đã bán, hạn khuyến mãi) đều lấy từ database. Chỉ dùng ở server.
import prismadb from "@/lib/prismadb";
import { getShopProducts } from "@/lib/shop";
import { ShopProduct } from "@/lib/shop-types";

const modelOf = (p: ShopProduct) => p.modelCode ?? p.id;

/** Mỗi mẫu giày chỉ giữ màu đứng đầu danh sách. */
const oneColorEach = (products: ShopProduct[]) =>
  products.filter((p, i) => products.findIndex((x) => modelOf(x) === modelOf(p)) === i);

export async function getHomeData() {
  const [products, soldRows] = await Promise.all([
    getShopProducts(),
    prismadb.orderItem.groupBy({
      by: ["productId"],
      where: { productId: { not: null }, Order: { status: { not: "CANCELLED" } } },
      _sum: { quantity: true },
    }),
  ]);

  const soldById = new Map(soldRows.map((r) => [r.productId, r._sum.quantity ?? 0]));
  const soldByModel = new Map<string, number>();
  for (const p of products) soldByModel.set(modelOf(p), (soldByModel.get(modelOf(p)) ?? 0) + (soldById.get(p.id) ?? 0));

  // Bán chạy: xếp theo tổng số đôi của cả mẫu, hiện màu bán được nhiều nhất.
  const bestSellers = oneColorEach(
    products
      .filter((p) => p.inStock && soldByModel.get(modelOf(p)))
      .sort((a, b) => (soldById.get(b.id) ?? 0) - (soldById.get(a.id) ?? 0))
  )
    .map((product) => ({ product, sold: soldByModel.get(modelOf(product))! }))
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 5);

  // Đang giảm giá: chỉ lấy (các) chương trình hết hạn sớm nhất để đồng hồ đúng với mọi đôi trong khối.
  const onSale = products.filter((p) => p.promotion && p.inStock);
  const endsAt = onSale.map((p) => p.promotion!.endsAt).sort()[0];
  const ending = onSale.filter((p) => p.promotion!.endsAt === endsAt);
  const names = Array.from(new Set(ending.map((p) => p.promotion!.name)));
  const leads = oneColorEach(ending);

  const categories = new Map<string, { name: string; slug: string; image: string }>();
  for (const { category, gender, avatarURL } of products) {
    if (!categories.has(category.slug)) {
      // Một số danh mục đã có sẵn giới tính trong tên
      const name = category.name.includes(gender) ? category.name : `${category.name} ${gender}`;
      categories.set(category.slug, { name, slug: category.slug, image: avatarURL });
    }
  }

  // Đôi hiện ở chấm đỏ trên ảnh phối đồ: ưu tiên giày chạy bộ nữ màu trắng cho giống ảnh.
  const pinned =
    products.find((p) => p.gender === "Nữ" && p.style === "Chạy bộ" && p.color.name === "Trắng" && p.inStock) ??
    products.find((p) => p.isFeatured && p.inStock) ??
    null;

  return {
    products,
    pinned,
    bestSellers,
    deals: endsAt
      ? { endsAt, name: names.length === 1 ? names[0] : null, products: [...leads, ...ending.filter((p) => !leads.includes(p))].slice(0, 8) }
      : null,
    maxDiscount: Math.max(0, ...products.map((p) => p.discount)),
    categories: Array.from(categories.values()),
  };
}

export const getTopDiscount = async () => {
  const now = new Date();
  const top = await prismadb.promotion.findFirst({
    where: { startDate: { lte: now }, endDate: { gte: now }, Product: { some: { isArchived: false } } },
    orderBy: { discountRate: "desc" },
    select: { discountRate: true },
  });
  return Number(top?.discountRate ?? 0);
};
