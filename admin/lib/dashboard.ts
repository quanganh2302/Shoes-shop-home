// Số liệu trang tổng quan. Ngày tính theo giờ Việt Nam (UTC+7, không đổi giờ mùa).
import type { OrderStatus, PaymentMethod } from "@prisma/client";
import prismadb from "@/lib/prismadb";
import { formatDate } from "@/admin/lib/format";

const DAY = 24 * 60 * 60 * 1000;
const OFFSET = 7 * 60 * 60 * 1000;
export const LOW_STOCK = 3;

export const RANGES = [
  { key: "7", label: "7 ngày", days: 7, bucket: 1 },
  { key: "30", label: "30 ngày", days: 30, bucket: 1 },
  { key: "84", label: "12 tuần", days: 84, bucket: 7 },
] as const;
export type Range = (typeof RANGES)[number];
export const getRange = (key?: string | string[]): Range => RANGES.find((r) => r.key === key) ?? RANGES[1];

export interface Slice {
  label: string;
  amount: number;
  count: number;
}

/** Phần trăm thay đổi so với kỳ trước; null khi kỳ trước bằng 0 nên không so được. */
const change = (current: number, previous: number) => (previous > 0 ? Math.round(((current - previous) / previous) * 100) : null);

const addTo = (map: Map<string, Slice>, label: string, amount: number, count: number) => {
  const row = map.get(label) ?? { label, amount: 0, count: 0 };
  map.set(label, { label, amount: row.amount + amount, count: row.count + count });
};
const sorted = (map: Map<string, Slice>) => Array.from(map.values()).sort((a, b) => b.amount - a.amount);

export async function getDashboard(range: Range, now = Date.now()) {
  const todayStart = Math.floor((now + OFFSET) / DAY) * DAY - OFFSET;
  const start = todayStart - (range.days - 1) * DAY;
  const span = range.days * DAY;
  // Kỳ trước dừng ở đúng giờ này để so công bằng: hôm nay vẫn chưa hết ngày.
  const previousStart = start - span;
  const previousEnd = now - span;
  const lowStockWhere = { qty_in_stoke: { lte: LOW_STOCK }, Product: { isArchived: false } };

  const [loaded, recent, lowStock, lowStockCount] = await Promise.all([
    prismadb.order.findMany({
      where: { createdAt: { gte: new Date(Math.min(previousStart, todayStart - DAY)) } },
      select: {
        status: true, total: true, phone: true, isPaid: true, paymentMethod: true, createdAt: true,
        items: {
          select: {
            name: true, colorName: true, image: true, quantity: true, unitPrice: true,
            Product: { select: { Brand: { select: { name: true } }, category: { select: { name: true } } } },
          },
        },
      },
    }),
    prismadb.order.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
    prismadb.productItem.findMany({
      where: lowStockWhere,
      include: { Product: { select: { id: true, name: true, Color: { select: { name: true } } } } },
      orderBy: [{ qty_in_stoke: "asc" }, { updatedAt: "desc" }],
      take: 6,
    }),
    prismadb.productItem.count({ where: lowStockWhere }),
  ]);

  type Loaded = (typeof loaded)[number];
  const between = (from: number, to: number) =>
    loaded.filter((o) => o.createdAt.getTime() >= from && o.createdAt.getTime() <= to);
  const valid = (orders: Loaded[]) => orders.filter((o) => o.status !== "CANCELLED");
  const sum = (orders: Loaded[]) => orders.reduce((total, o) => total + o.total, 0);
  const units = (orders: Loaded[]) => orders.reduce((n, o) => n + o.items.reduce((m, i) => m + i.quantity, 0), 0);

  const all = between(start, now);
  const orders = valid(all);
  const before = valid(between(previousStart, previousEnd));
  const revenue = sum(orders);
  const average = orders.length ? Math.round(revenue / orders.length) : 0;
  const averageBefore = before.length ? sum(before) / before.length : 0;

  const phones = Array.from(new Set(orders.map((o) => o.phone)));
  const returning = phones.length
    ? (
        await prismadb.order.findMany({
          where: { phone: { in: phones }, createdAt: { lt: new Date(start) }, status: { not: "CANCELLED" } },
          distinct: ["phone"],
          select: { phone: true },
        })
      ).length
    : 0;

  const series = Array.from({ length: range.days / range.bucket }, (_, i) => {
    const from = start + i * range.bucket * DAY;
    const to = from + range.bucket * DAY;
    const inside = (list: Loaded[], shift: number) =>
      list.filter((o) => o.createdAt.getTime() >= from - shift && o.createdAt.getTime() < to - shift);
    const current = inside(orders, 0);
    const day = (time: number) => formatDate(new Date(time)).slice(0, 5);
    return {
      label: day(from),
      title: range.bucket === 1 ? formatDate(new Date(from)) : `${day(from)} – ${day(Math.min(to - 1, now))}`,
      amount: sum(current),
      previous: sum(inside(before, span)),
      orders: current.length,
    };
  });

  const categories = new Map<string, Slice>();
  const brands = new Map<string, Slice>();
  const best = new Map<string, { key: string; name: string; colorName: string; image: string; quantity: number; revenue: number }>();
  for (const item of orders.flatMap((o) => o.items)) {
    const amount = item.quantity * item.unitPrice;
    addTo(categories, item.Product?.category.name ?? "Sản phẩm đã xoá", amount, item.quantity);
    addTo(brands, item.Product?.Brand.name ?? "Sản phẩm đã xoá", amount, item.quantity);
    const key = `${item.name}|${item.colorName}`;
    const row = best.get(key) ?? { key, name: item.name, colorName: item.colorName, image: item.image, quantity: 0, revenue: 0 };
    best.set(key, { ...row, quantity: row.quantity + item.quantity, revenue: row.revenue + amount });
  }

  const count = (status: OrderStatus) => all.filter((o) => o.status === status);
  const byStatus = (["PENDING", "CONFIRMED", "SHIPPING", "COMPLETED", "CANCELLED"] as const).map((status) => ({
    status, count: count(status).length, amount: sum(count(status)),
  }));
  const byPayment = (["COD", "BANK"] as PaymentMethod[]).map((method) => {
    const list = orders.filter((o) => o.paymentMethod === method);
    return { method, count: list.length, amount: sum(list) };
  });

  const today = valid(between(todayStart, now));
  const yesterday = valid(between(todayStart - DAY, todayStart - 1));
  const unpaid = orders.filter((o) => !o.isPaid);

  return {
    revenue, orderCount: orders.length, average, units: units(orders),
    delta: {
      revenue: change(revenue, sum(before)),
      orderCount: change(orders.length, before.length),
      average: change(average, averageBefore),
      units: change(units(orders), units(before)),
    },
    today: { revenue: sum(today), orders: today.length, yesterday: sum(yesterday) },
    unpaid: { amount: sum(unpaid), count: unpaid.length },
    paidAmount: revenue - sum(unpaid),
    customers: { total: phones.length, returning },
    cancelled: { count: all.length - orders.length, rate: all.length ? Math.round(((all.length - orders.length) / all.length) * 100) : 0 },
    series, byStatus, byPayment,
    categories: sorted(categories),
    brands: sorted(brands),
    bestSellers: Array.from(best.values()).sort((a, b) => b.quantity - a.quantity || b.revenue - a.revenue).slice(0, 5),
    recent, lowStock, lowStockCount,
  };
}
