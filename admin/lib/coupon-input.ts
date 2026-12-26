import { text } from "@/admin/lib/api-error";

const whole = (value: unknown) => (value === null || value === undefined || value === "" ? null : Number(value));
const valid = (n: number | null, min: number) => n === null || (Number.isInteger(n) && n >= min && n <= 1_000_000_000);

/** Trả về câu lỗi (chuỗi) hoặc dữ liệu hợp lệ. */
export function couponInput(body: any) {
  const code = text(body.code).toUpperCase();
  const description = text(body.description);
  const kind = body.kind === "FIXED" ? ("FIXED" as const) : ("PERCENT" as const);
  const value = Number(body.value);
  const maxDiscount = kind === "PERCENT" ? whole(body.maxDiscount) : null;
  const minSubtotal = whole(body.minSubtotal) ?? 0;
  const usageLimit = whole(body.usageLimit);
  const startDate = new Date(body.date?.from ?? "");
  const endDate = new Date(body.date?.to ?? "");
  if (!/^[A-Z0-9]{3,20}$/.test(code)) return "Mã gồm 3 đến 20 chữ cái không dấu hoặc số";
  if (!description) return "Vui lòng nhập mô tả";
  if (!valid(value, 1)) return "Mức giảm phải là số nguyên lớn hơn 0";
  if (kind === "PERCENT" && value > 100) return "Phần trăm giảm phải từ 1 đến 100";
  if (!valid(maxDiscount, 1)) return "Giảm tối đa chưa đúng";
  if (!valid(minSubtotal, 0)) return "Đơn tối thiểu chưa đúng";
  if (!valid(usageLimit, 1)) return "Số lượt dùng chưa đúng";
  if (isNaN(startDate.getTime())) return "Vui lòng chọn ngày bắt đầu";
  if (isNaN(endDate.getTime())) return "Vui lòng chọn ngày kết thúc";
  if (endDate < startDate) return "Ngày kết thúc phải sau ngày bắt đầu";
  return { code, description, kind, value, maxDiscount, minSubtotal, usageLimit, startDate, endDate, isPublic: body.isPublic !== "no" };
}
