// Số liệu trang tổng quan. Ngày tính theo giờ Việt Nam (UTC+7, không đổi giờ mùa).
import prismadb from "@/lib/prismadb";
import { formatDate } from "@/admin/lib/format";

const DAY = 24 * 60 * 60 * 1000;
const OFFSET = 7 * 60 * 60 * 1000;
export const LOW_STOCK = 3;

export async function getDashboard(now = Date.now()) {
  const todayStart = Math.floor((now + OFFSET) / DAY) * DAY - OFFSET;
  const weekStart = todayStart - 6 * DAY;
  const lowStockWhere = { qty_in_stoke: { lte: LOW_STOCK }, Product: { isArchived: false } };

  const [week, recent, lowStock, lowStockCount, sold] = await Promise.all([
    prismadb.order.findMany({
      where: { createdAt: { gte: new Date(weekStart) }, status: { not: "CANCELLED" } },
      select: { total: true, phone: true, createdAt: true },
    }),
    prismadb.order.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    prismadb.productItem.findMany({
      where: lowStockWhere,
      include: { Product: { select: { id: true, name: true, Color: { select: { name: true } } } } },
      orderBy: [{ qty_in_stoke: "asc" }, { updatedAt: "desc" }],
      take: 6,
    }),
    prismadb.productItem.count({ where: lowStockWhere }),
    prismadb.orderItem.findMany({
      where: { Order: { createdAt: { gte: new Date(todayStart - 29 * DAY) }, status: { not: "CANCELLED" } } },
      select: { name: true, colorName: true, quantity: true, unitPrice: true },
    }),
  ]);

  const days = Array.from({ length: 7 }, (_, i) => {
    const start = weekStart + i * DAY;
    const amount = week
      .filter((o) => o.createdAt.getTime() >= start && o.createdAt.getTime() < start + DAY)
      .reduce((sum, o) => sum + o.total, 0);
    return { day: formatDate(new Date(start)).slice(0, 5), amount };
  });

  const best = new Map<string, { key: string; name: string; colorName: string; quantity: number; revenue: number }>();
  for (const item of sold) {
    const key = `${item.name}|${item.colorName}`;
    const row = best.get(key) ?? { key, name: item.name, colorName: item.colorName, quantity: 0, revenue: 0 };
    row.quantity += item.quantity;
    row.revenue += item.quantity * item.unitPrice;
    best.set(key, row);
  }

  return {
    days,
    revenue: week.reduce((sum, o) => sum + o.total, 0),
    orderCount: week.length,
    customers: new Set(week.map((o) => o.phone)).size,
    recent,
    lowStock,
    lowStockCount,
    bestSellers: Array.from(best.values())
      .sort((a, b) => b.quantity - a.quantity || b.revenue - a.revenue)
      .slice(0, 5),
  };
}
