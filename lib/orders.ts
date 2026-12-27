// Đặt hàng và đổi trạng thái đơn. Giá, tồn kho luôn tính lại ở server.
import { randomInt } from "crypto";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import prismadb from "@/lib/prismadb";
import { couponDiscount, couponProblem, normalizeCode } from "@/lib/coupon";
import { activeDiscount, discounted } from "@/lib/shop";
import { OrderStatusKey, ShopOrder, shippingFor, variantLabel } from "@/lib/shop-types";

export class OrderError extends Error {}

export const orderInput = z.object({
  customerName: z.string().trim().min(2, "Vui lòng nhập họ tên").max(80),
  phone: z.string().trim().regex(/^0\d{9}$/, "Số điện thoại gồm 10 số, bắt đầu bằng 0"),
  email: z.string().trim().email("Email không hợp lệ").max(120).optional().or(z.literal("")),
  address: z.string().trim().min(8, "Vui lòng nhập địa chỉ đầy đủ").max(300),
  note: z.string().trim().max(500).optional(),
  paymentMethod: z.enum(["COD", "BANK"]),
  couponCode: z.string().trim().max(30).optional(),
  items: z
    .array(z.object({ productId: z.string(), size: z.string(), quantity: z.number().int().min(1).max(10) }))
    .min(1, "Giỏ hàng đang trống")
    .max(30),
});

// Bỏ các ký tự dễ nhầm (0/O, 1/I). Mã đủ dài để không đoán được đơn của người khác.
const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
export const newOrderCode = () =>
  "WD" + Array.from({ length: 8 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");

export async function createOrder(input: z.infer<typeof orderInput>, userId?: string) {
  // Gộp dòng trùng và khoá theo thứ tự cố định để hai đơn cùng lúc không chờ chéo nhau.
  const lines = new Map<string, { productId: string; size: string; quantity: number }>();
  for (const i of input.items) {
    const key = `${i.productId}|${i.size}`;
    lines.set(key, { ...i, quantity: (lines.get(key)?.quantity ?? 0) + i.quantity });
  }
  const sorted = Array.from(lines.entries()).sort(([a], [b]) => (a < b ? -1 : 1)).map(([, l]) => l);

  return prismadb.$transaction(
    async (tx) => {
      const products = await tx.product.findMany({
        where: { id: { in: sorted.map((l) => l.productId) }, isArchived: false },
        include: { Color: true, Promotion: true },
      });
      const items = [];
      for (const line of sorted) {
        const product = products.find((p) => p.id === line.productId);
        if (!product) throw new OrderError("Có sản phẩm trong giỏ đã ngừng bán");
        const { count } = await tx.productItem.updateMany({
          where: { productId: line.productId, sizeValue: line.size, qty_in_stoke: { gte: line.quantity } },
          data: { qty_in_stoke: { decrement: line.quantity } },
        });
        if (count !== 1) {
          throw new OrderError(`${product.name} (${variantLabel(product.Color.name, line.size)}) không đủ hàng`);
        }
        const price = Number(product.price);
        const discount = activeDiscount(product.Promotion);
        items.push({
          productId: product.id,
          name: product.name,
          colorName: product.Color.name,
          sizeValue: line.size,
          image: product.avatarURL,
          unitPrice: discount ? discounted(price, discount) : price,
          quantity: line.quantity,
        });
      }
      const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
      const shippingFee = shippingFor(subtotal);
      let coupon: { code: string; discount: number } | null = null;
      if (input.couponCode) {
        const found = await tx.coupon.findUnique({ where: { code: normalizeCode(input.couponCode) } });
        const problem = couponProblem(found, subtotal);
        if (!found || problem) throw new OrderError(problem ?? "Mã giảm giá không đúng");
        // Điều kiện usedCount chặn hai đơn cùng lúc dùng quá số lượt.
        const { count } = await tx.coupon.updateMany({
          where: { id: found.id, ...(found.usageLimit === null ? {} : { usedCount: { lt: found.usageLimit } }) },
          data: { usedCount: { increment: 1 } },
        });
        if (count !== 1) throw new OrderError("Mã giảm giá đã hết lượt dùng");
        coupon = { code: found.code, discount: couponDiscount(found, subtotal) };
      }
      // Phiên đăng nhập có thể còn hạn dù tài khoản đã bị xoá: khi đó lưu như khách vãng lai.
      const owner = userId ? await tx.user.findUnique({ where: { id: userId }, select: { id: true } }) : null;
      return tx.order.create({
        data: {
          code: newOrderCode(),
          customerName: input.customerName,
          phone: input.phone,
          email: input.email || null,
          address: input.address,
          note: input.note || null,
          paymentMethod: input.paymentMethod,
          subtotal,
          shippingFee,
          couponCode: coupon?.code,
          discount: coupon?.discount ?? 0,
          total: subtotal - (coupon?.discount ?? 0) + shippingFee,
          userId: owner?.id,
          items: { create: items },
          events: { create: { status: "PENDING" } },
        },
        select: { code: true },
      });
    },
    { timeout: 15_000, maxWait: 10_000 }
  );
}

export const NEXT_STATUS: Record<OrderStatusKey, OrderStatusKey[]> = {
  PENDING: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["SHIPPING", "CANCELLED"],
  SHIPPING: ["COMPLETED", "CANCELLED"],
  COMPLETED: [],
  CANCELLED: [],
};

export async function changeOrderStatus(id: string, next: OrderStatusKey) {
  return prismadb.$transaction(async (tx) => {
    const order = await tx.order.findUnique({ where: { id }, include: { items: true } });
    if (!order) throw new OrderError("Không tìm thấy đơn hàng");
    if (!NEXT_STATUS[order.status].includes(next)) throw new OrderError("Không thể chuyển sang trạng thái này");
    // Điều kiện status chặn hai lần bấm cùng lúc cộng tồn kho hai lần.
    const { count } = await tx.order.updateMany({
      where: { id, status: order.status },
      data: { status: next, ...(next === "COMPLETED" ? { isPaid: true } : {}) },
    });
    if (count !== 1) throw new OrderError("Đơn vừa được người khác cập nhật, hãy tải lại trang");
    await tx.orderEvent.create({ data: { orderId: id, status: next } });
    if (next === "CANCELLED") {
      if (order.couponCode) {
        await tx.coupon.updateMany({ where: { code: order.couponCode, usedCount: { gt: 0 } }, data: { usedCount: { decrement: 1 } } });
      }
      for (const item of order.items) {
        if (!item.productId) continue;
        await tx.productItem.updateMany({
          where: { productId: item.productId, sizeValue: item.sizeValue },
          data: { qty_in_stoke: { increment: item.quantity } },
        });
      }
    }
    return { status: next };
  });
}

const orderInclude = {
  items: { include: { Review: { select: { id: true } } } },
  events: { orderBy: { createdAt: "asc" } },
} satisfies Prisma.OrderInclude;
type OrderRow = Prisma.OrderGetPayload<{ include: typeof orderInclude }>;
export const toShopOrder = ({ userId, updatedAt, createdAt, items, events, ...order }: OrderRow): ShopOrder => ({
  ...order,
  createdAt: createdAt.toISOString(),
  events: events.map((e) => ({ status: e.status, createdAt: e.createdAt.toISOString() })),
  items: items.map(({ orderId, Review, ...item }) => ({ ...item, reviewed: !!Review })),
});

export const getOrderByCode = async (code: string) => {
  const order = await prismadb.order.findUnique({ where: { code: code.trim().toUpperCase() }, include: orderInclude });
  return order && toShopOrder(order);
};

export const getOrdersOfUser = async (userId: string) =>
  (await prismadb.order.findMany({ where: { userId }, include: orderInclude, orderBy: { createdAt: "desc" } })).map(toShopOrder);
