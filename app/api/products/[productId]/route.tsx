import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail } from "@/admin/lib/api-error";
import { productInput, saveStock } from "@/admin/lib/product-input";

export const dynamic = "force-dynamic";

type Context = { params: { productId: string } };

export const PATCH = async (req: Request, { params }: Context) => {
  try {
    const input = productInput(await req.json());
    if (typeof input === "string") return fail(input);
    const product = await prismadb.$transaction(
      async (tx) => {
        const updated = await tx.product.update({ where: { id: params.productId }, data: input.data });
        await saveStock(tx, params.productId, input.stock);
        return updated;
      },
      { timeout: 15_000, maxWait: 10_000 }
    );
    return NextResponse.json(product);
  } catch (error) {
    return apiError("[PRODUCT_PATCH]", error, { unique: "SKU này đã tồn tại" });
  }
};

export const DELETE = async (_req: Request, { params }: Context) => {
  try {
    return NextResponse.json(await prismadb.product.delete({ where: { id: params.productId } }));
  } catch (error) {
    return apiError("[PRODUCT_DELETE]", error, { inUse: "Không thể xoá: sản phẩm đang được sử dụng" });
  }
};

export const GET = async (_req: Request, { params }: Context) => {
  try {
    return NextResponse.json(await prismadb.product.findUnique({ where: { id: params.productId } }));
  } catch (error) {
    return apiError("[PRODUCT_GET]", error);
  }
};
