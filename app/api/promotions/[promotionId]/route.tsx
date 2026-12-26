import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail } from "@/admin/lib/api-error";
import { promotionInput } from "@/admin/lib/promotion-input";

export const dynamic = "force-dynamic";

type Context = { params: { promotionId: string } };

export const PATCH = async (req: Request, { params }: Context) => {
  try {
    const data = promotionInput(await req.json());
    if (typeof data === "string") return fail(data);
    return NextResponse.json(await prismadb.promotion.update({ where: { id: params.promotionId }, data }));
  } catch (error) {
    return apiError("[PROMOTION_PATCH]", error);
  }
};

export const DELETE = async (_req: Request, { params }: Context) => {
  try {
    return NextResponse.json(await prismadb.promotion.delete({ where: { id: params.promotionId } }));
  } catch (error) {
    return apiError("[PROMOTION_DELETE]", error, { inUse: "Không thể xoá: khuyến mãi đang được áp dụng cho sản phẩm" });
  }
};

export const GET = async (_req: Request, { params }: Context) => {
  try {
    return NextResponse.json(await prismadb.promotion.findUnique({ where: { id: params.promotionId } }));
  } catch (error) {
    return apiError("[PROMOTION_GET]", error);
  }
};
