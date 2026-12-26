import { text } from "@/admin/lib/api-error";

/** Trả về câu lỗi (chuỗi) hoặc dữ liệu hợp lệ. */
export function colorInput(body: { name?: unknown; value?: unknown }) {
  const name = text(body.name);
  const value = text(body.value).toLowerCase();
  if (!name) return "Vui lòng nhập tên màu";
  if (!/^#([0-9a-f]{3}|[0-9a-f]{6})$/.test(value)) return "Mã màu phải có dạng #RRGGBB";
  return { name, value };
}
