import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail } from "@/admin/lib/api-error";
import { productItemInput, syncStock } from "@/admin/lib/stock";

type Context = { params: { productItemId: string } };

export const PATCH = async (req: Request, { params }: Context) => {
  try {
    const data = productItemInput(await req.json());
    if (typeof data === "string") return fail(data);
    const before = await prismadb.productItem.findUnique({ where: { id: params.productItemId } });
    const item = await prismadb.productItem.update({ where: { id: params.productItemId }, data });
    await syncStock(prismadb, data.productId);
    if (before && before.productId !== data.productId) await syncStock(prismadb, before.productId);
    return NextResponse.json(item);
  } catch (error) {
    return apiError("[PRODUCT_ITEM_PATCH]", error, { unique: "Sản phẩm này đã có size đó" });
  }
};

export const DELETE = async (_req: Request, { params }: Context) => {
  try {
    const item = await prismadb.productItem.delete({ where: { id: params.productItemId } });
    await syncStock(prismadb, item.productId);
    return NextResponse.json(item);
  } catch (error) {
    return apiError("[PRODUCT_ITEM_DELETE]", error);
  }
};
