const vnd = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });
export const formatVnd = (value: number) => vnd.format(value);

/** "Giày chạy bộ Nữ" -> "giay-chay-bo-nu". Dùng cho URL và tìm kiếm không dấu. */
export const slugify = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** Ảnh trong public/ lưu dạng "/images/..." và cần basePath (vd. /demo/shoes) khi hiển thị. */
export const assetUrl = (src: string) =>
  src.startsWith("/") ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}` : src;
