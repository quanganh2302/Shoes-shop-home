import { OrderStatusKey } from "@/lib/shop-types";

export const STATUS_BADGE: Record<OrderStatusKey, string> = {
  PENDING: "bg-amber-100 text-amber-900",
  CONFIRMED: "bg-blue-100 text-blue-900",
  SHIPPING: "bg-primary-primary50 text-primary",
  COMPLETED: "bg-green-100 text-green-900",
  CANCELLED: "bg-red-100 text-red-900",
};

// Cố định múi giờ để server (UTC khi deploy) và trình duyệt vẽ giống nhau.
export const formatDate = (iso: string) =>
  new Date(iso).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", dateStyle: "short", timeStyle: "short" });
