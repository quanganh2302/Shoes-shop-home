export type DemoOrder = { id: string; customer: string; day: string; status: "Hoàn thành" | "Đang giao" | "Đang xử lý"; items: { product: string; price: number; quantity: number }[] };
export const days = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"] as const;
export const orders: DemoOrder[] = [
  { id: "#WD-1024", customer: "Nguyễn Minh Anh", day: "CN", status: "Đang xử lý", items: [{ product: "Urban Runner", price: 1290000, quantity: 1 }, { product: "Cloud Step", price: 890000, quantity: 1 }] },
  { id: "#WD-1023", customer: "Trần Gia Huy", day: "T7", status: "Đang giao", items: [{ product: "Urban Runner", price: 1290000, quantity: 2 }] },
  { id: "#WD-1022", customer: "Lê Bảo Ngọc", day: "T6", status: "Hoàn thành", items: [{ product: "Everyday Court", price: 990000, quantity: 1 }] },
  { id: "#WD-1021", customer: "Phạm Quang Huy", day: "T5", status: "Hoàn thành", items: [{ product: "Cloud Step", price: 890000, quantity: 2 }] },
  { id: "#WD-1020", customer: "Vũ Mai Linh", day: "T4", status: "Hoàn thành", items: [{ product: "Urban Runner", price: 1290000, quantity: 1 }] },
  { id: "#WD-1019", customer: "Đặng Hoàng Nam", day: "T3", status: "Hoàn thành", items: [{ product: "Everyday Court", price: 990000, quantity: 2 }] },
  { id: "#WD-1018", customer: "Bùi Thu Hà", day: "T2", status: "Hoàn thành", items: [{ product: "Cloud Step", price: 890000, quantity: 1 }] },
];
export const lowStock = [{ product: "Urban Runner", variant: "Đen / Size 40", quantity: 2 }, { product: "Cloud Step", variant: "Trắng / Size 37", quantity: 3 }, { product: "Everyday Court", variant: "Kem / Size 39", quantity: 4 }];
export const formatVnd = (value: number) => new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(value);
export const orderTotal = (order: DemoOrder) => order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
export const revenueByDay = days.map(day => ({ day, amount: orders.filter(order => order.day === day).reduce((sum, order) => sum + orderTotal(order), 0) }));
export const revenue = revenueByDay.reduce((sum, day) => sum + day.amount, 0);
export const bestSellers = Object.values(orders.flatMap(order => order.items).reduce<Record<string, { product: string; quantity: number; revenue: number }>>((result, item) => {
  const product = result[item.product] ?? { product: item.product, quantity: 0, revenue: 0 };
  product.quantity += item.quantity; product.revenue += item.price * item.quantity; result[item.product] = product; return result;
}, {})).sort((a, b) => b.quantity - a.quantity);
export const customers = new Set(orders.map(order => order.customer)).size;
