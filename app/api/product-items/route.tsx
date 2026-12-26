import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail } from "@/admin/lib/api-error";
import { productItemInput, syncStock } from "@/admin/lib/stock";

export const dynamic = "force-dynamic";

export const POST = async (req: Request) => {
  try {
    const data = productItemInput(await req.json());
    if (typeof data === "string") return fail(data);
    const item = await prismadb.productItem.create({ data });
    await syncStock(prismadb, data.productId);
    return NextResponse.json(item);
  } catch (error) {
    return apiError("[PRODUCT_ITEM_POST]", error, { unique: "Sản phẩm này đã có size đó, hãy sửa số lượng" });
  }
};

export const GET = async () => {
  try {
    return NextResponse.json(await prismadb.productItem.findMany());
  } catch (error) {
    return apiError("[PRODUCT_ITEM_GET]", error);
  }
};
