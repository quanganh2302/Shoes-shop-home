import { Prisma } from "@prisma/client";

/** Product.qty_in_stoke là tổng tồn kho các size. */
export async function syncStock(db: Prisma.TransactionClient, productId: string) {
  const total = await db.productItem.aggregate({ _sum: { qty_in_stoke: true }, where: { productId } });
  await db.product.update({ where: { id: productId }, data: { qty_in_stoke: total._sum.qty_in_stoke ?? 0 } });
}

export const isQuantity = (value: unknown) =>
  value !== "" && value !== null && Number.isInteger(Number(value)) && Number(value) >= 0 && Number(value) <= 1_000_000;

export function productItemInput(body: any) {
  const { productId, sizeValue, qty_in_stoke } = body;
  if (!productId) return "Vui lòng chọn sản phẩm";
  if (!sizeValue) return "Vui lòng chọn size";
  if (!isQuantity(qty_in_stoke)) return "Số lượng phải là số nguyên từ 0 trở lên";
  return { productId: String(productId), sizeValue: String(sizeValue), qty_in_stoke: Number(qty_in_stoke) };
}
