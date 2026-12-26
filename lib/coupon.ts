// Quy tắc mã giảm giá: hàm thuần, dùng ở cả lúc xem trước lẫn lúc đặt hàng.
import type { Coupon } from "@prisma/client";
import { formatVnd } from "@/lib/format";

export const normalizeCode = (code: string) => code.trim().toUpperCase();

/** Lý do không dùng được mã, null nếu dùng được. */
export const couponProblem = (coupon: Coupon | null, subtotal: number, now = new Date()): string | null => {
  if (!coupon || coupon.startDate > now) return "Mã giảm giá không đúng";
  if (coupon.endDate < now) return "Mã giảm giá đã hết hạn";
  if (coupon.usageLimit !== null && coupon.usedCount >= coupon.usageLimit) return "Mã giảm giá đã hết lượt dùng";
  if (subtotal < coupon.minSubtotal) return `Mã ${coupon.code} áp dụng cho đơn từ ${formatVnd(coupon.minSubtotal)}`;
  return null;
};

/** Số tiền giảm trên tạm tính, không gồm phí vận chuyển. */
export const couponDiscount = (coupon: Pick<Coupon, "kind" | "value" | "maxDiscount">, subtotal: number) => {
  const raw = coupon.kind === "PERCENT" ? Math.round((subtotal * coupon.value) / 100 / 1000) * 1000 : coupon.value;
  return Math.min(raw, coupon.maxDiscount ?? raw, subtotal);
};
