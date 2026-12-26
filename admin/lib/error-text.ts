import { isAxiosError } from "axios";

const FALLBACK = "Có lỗi xảy ra, vui lòng thử lại";

/** Lấy câu thông báo máy chủ trả về để hiện trong toast. */
export function errorText(error: unknown) {
  if (!isAxiosError(error) || !error.response) return "Không kết nối được máy chủ";
  const { data } = error.response;
  if (data === "Unauthorized") return "Phiên đăng nhập đã hết hạn, hãy đăng nhập lại";
  if (typeof data !== "string" || !data || data.startsWith("<") || /^internal error$/i.test(data)) return FALLBACK;
  return data;
}
