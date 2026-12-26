import { text } from "@/admin/lib/api-error";

/** Trả về câu lỗi (chuỗi) hoặc dữ liệu hợp lệ. */
export function promotionInput(body: any) {
  const name = text(body.name);
  const description = text(body.description);
  const discountRate = Number(body.discountRate);
  const startDate = new Date(body.date?.from ?? "");
  const endDate = new Date(body.date?.to ?? "");
  if (!name) return "Vui lòng nhập tên chương trình";
  if (!description) return "Vui lòng nhập mô tả";
  if (!(discountRate >= 1 && discountRate <= 100)) return "Phần trăm giảm phải từ 1 đến 100";
  if (isNaN(startDate.getTime())) return "Vui lòng chọn ngày bắt đầu";
  if (isNaN(endDate.getTime())) return "Vui lòng chọn ngày kết thúc";
  if (endDate < startDate) return "Ngày kết thúc phải sau ngày bắt đầu";
  return { name, description, discountRate, startDate, endDate };
}
