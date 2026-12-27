// Đánh giá sản phẩm. Chỉ khách có đơn đã hoàn thành mới viết được, và phải được duyệt mới hiện. Chỉ dùng ở server.
import { z } from "zod";
import prismadb from "@/lib/prismadb";
import { OrderError } from "@/lib/orders";
import { ShopProduct, ShopReview, variantLabel } from "@/lib/shop-types";

export const reviewInput = z.object({
  orderCode: z.string().trim().min(1).max(30),
  orderItemId: z.string().min(1).max(60),
  rating: z.number().int().min(1, "Vui lòng chọn số sao").max(5),
  comment: z.string().trim().min(5, "Vui lòng viết ít nhất 5 ký tự").max(1000, "Đánh giá tối đa 1000 ký tự"),
});

export async function createReview({ orderCode, orderItemId, rating, comment }: z.infer<typeof reviewInput>) {
  const item = await prismadb.orderItem.findFirst({
    where: { id: orderItemId, Order: { code: orderCode.toUpperCase(), status: "COMPLETED" } },
    include: { Review: true },
  });
  if (!item) throw new OrderError("Chỉ đánh giá được sản phẩm trong đơn đã hoàn thành");
  if (!item.productId) throw new OrderError("Sản phẩm này đã ngừng bán");
  if (item.Review) throw new OrderError("Bạn đã đánh giá sản phẩm này");
  await prismadb.review.create({ data: { productId: item.productId, orderItemId, rating, comment } });
}

/** "Nguyễn Minh Anh" -> "Minh Anh N." để không lộ đầy đủ họ tên người mua. */
const shortName = (name: string) => {
  const [first, ...rest] = name.trim().split(/\s+/);
  return rest.length ? `${rest.join(" ")} ${first[0]}.` : first;
};

/** Đánh giá đã duyệt của mọi màu cùng mẫu, mới nhất trước, kèm số lượng theo từng mức sao. */
export async function getReviews(product: ShopProduct) {
  const where = { status: "APPROVED" as const, productId: { in: product.variants.map((v) => v.id) } };
  const [rows, groups] = await Promise.all([
    prismadb.review.findMany({
      where,
      include: { OrderItem: { select: { colorName: true, sizeValue: true, Order: { select: { customerName: true } } } } },
      orderBy: { createdAt: "desc" },
      take: 20,
    }),
    prismadb.review.groupBy({ by: ["rating"], where, _count: { _all: true } }),
  ]);
  return {
    list: rows.map((r): ShopReview => ({
      id: r.id,
      author: shortName(r.OrderItem.Order.customerName),
      rating: r.rating,
      comment: r.comment,
      bought: `Màu ${variantLabel(r.OrderItem.colorName, r.OrderItem.sizeValue)}`,
      createdAt: r.createdAt.toISOString(),
    })),
    byStar: [5, 4, 3, 2, 1].map((star) => ({ star, count: groups.find((g) => g.rating === star)?._count._all ?? 0 })),
  };
}
