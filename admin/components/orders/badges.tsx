import { ORDER_STATUS_LABEL, OrderStatusKey } from "@/lib/shop-types";

const statusStyle: Record<OrderStatusKey, string> = {
  PENDING: "bg-amber-50 text-amber-800",
  CONFIRMED: "bg-indigo-50 text-indigo-700",
  SHIPPING: "bg-blue-50 text-blue-700",
  COMPLETED: "bg-emerald-50 text-emerald-700",
  CANCELLED: "bg-slate-100 text-slate-600",
};
const pill = "inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium";

export const StatusBadge = ({ status }: { status: OrderStatusKey }) => (
  <span className={`${pill} ${statusStyle[status]}`}>{ORDER_STATUS_LABEL[status]}</span>
);

export const PaidBadge = ({ paid }: { paid: boolean }) => (
  <span className={`${pill} ${paid ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
    {paid ? "Đã thanh toán" : "Chưa thanh toán"}
  </span>
);
