// Kiểm tra dữ liệu sản phẩm và lưu tồn kho theo size.
import { Prisma } from "@prisma/client";
import { text } from "@/admin/lib/api-error";
import { isQuantity, syncStock } from "@/admin/lib/stock";

/** Chỉ gồm các size có thay đổi: số lượng mới, hoặc null nếu bỏ size đó. */
export type StockChanges = Record<string, number | null>;

/** Trả về câu lỗi (chuỗi) hoặc dữ liệu hợp lệ. */
export function productInput(body: any) {
  const data = {
    name: text(body.name),
    SKU: text(body.SKU),
    description: text(body.description),
    colorId: text(body.colorId),
    brandId: text(body.brandId),
    styleId: text(body.styleId),
    categoryId: text(body.categoryId),
    avatarURL: text(body.avatarURL),
    images: Array.isArray(body.images) ? body.images.filter((i: unknown) => typeof i === "string" && i) : [],
    price: Number(body.price),
    modelCode: text(body.modelCode) || null,
    promotionId: text(body.promotionId) || null,
    isFeatured: Boolean(body.isFeatured),
    isArchived: Boolean(body.isArchived),
  };
  if (!data.name) return "Vui lòng nhập tên sản phẩm";
  if (!data.SKU) return "Vui lòng nhập SKU";
  if (!data.categoryId) return "Vui lòng chọn danh mục";
  if (!data.brandId) return "Vui lòng chọn thương hiệu";
  if (!data.styleId) return "Vui lòng chọn kiểu dáng";
  if (!data.colorId) return "Vui lòng chọn màu";
  if (!Number.isInteger(data.price) || data.price <= 0 || data.price > 1_000_000_000) return "Giá phải là số nguyên VNĐ lớn hơn 0";
  if (!data.description) return "Vui lòng nhập mô tả";
  if (!data.avatarURL) return "Vui lòng chọn ảnh đại diện";
  if (!data.images.length) return "Vui lòng thêm ít nhất một ảnh";
  const stock: StockChanges = body.stock ?? {};
  if (Object.values(stock).some((qty) => qty !== null && !isQuantity(qty))) return "Tồn kho phải là số nguyên từ 0 trở lên";
  return { data, stock };
}

export async function saveStock(db: Prisma.TransactionClient, productId: string, stock: StockChanges) {
  if (!Object.keys(stock).length) return;
  for (const [sizeValue, qty] of Object.entries(stock)) {
    if (qty === null) {
      await db.productItem.deleteMany({ where: { productId, sizeValue } });
    } else {
      await db.productItem.upsert({
        where: { productId_sizeValue: { productId, sizeValue } },
        create: { productId, sizeValue, qty_in_stoke: Number(qty) },
        update: { qty_in_stoke: Number(qty) },
      });
    }
  }
  await syncStock(db, productId);
}
