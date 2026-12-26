import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail, text } from "@/admin/lib/api-error";
import { productInput, saveStock } from "@/admin/lib/product-input";

export const dynamic = "force-dynamic";

export const POST = async (req: Request) => {
  try {
    const body = await req.json();
    const input = productInput(body);
    if (typeof input === "string") return fail(input);
    const product = await prismadb.$transaction(
      async (tx) => {
        const created = await tx.product.create({ data: input.data });
        await saveStock(tx, created.id, input.stock);
        // "Thêm màu khác": mẫu gốc chưa có mã thì gán cùng mã để hai màu nối với nhau.
        const sourceId = text(body.linkFromId);
        if (sourceId && input.data.modelCode) {
          await tx.product.updateMany({ where: { id: sourceId, modelCode: null }, data: { modelCode: input.data.modelCode } });
        }
        return created;
      },
      { timeout: 15_000, maxWait: 10_000 }
    );
    return NextResponse.json(product);
  } catch (error) {
    return apiError("[PRODUCT_POST]", error, { unique: "SKU này đã tồn tại" });
  }
};

export const GET = async () => {
  try {
    return NextResponse.json(await prismadb.product.findMany());
  } catch (error) {
    return apiError("[PRODUCT_GET]", error);
  }
};
