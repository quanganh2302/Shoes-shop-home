import prismadb from "@/lib/prismadb";
import { fail } from "@/admin/lib/api-error";

/** Gắn sản phẩm vào bộ sưu tập, không cho trùng cặp (database không có ràng buộc này). */
export async function linkInput(body: any, id?: string) {
  const { productId, collectionId } = body;
  if (!productId) return fail("Vui lòng chọn sản phẩm");
  if (!collectionId) return fail("Vui lòng chọn bộ sưu tập");
  const data = { productId: String(productId), collectionId: String(collectionId) };
  const same = await prismadb.productAndCollection.findFirst({ where: { ...data, NOT: id ? { id } : undefined } });
  return same ? fail("Sản phẩm đã có trong bộ sưu tập này", 409) : data;
}
