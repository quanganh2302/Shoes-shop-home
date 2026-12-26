import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail } from "@/admin/lib/api-error";
import { promotionInput } from "@/admin/lib/promotion-input";

export const dynamic = "force-dynamic";

export const POST = async (req: Request) => {
  try {
    const data = promotionInput(await req.json());
    if (typeof data === "string") return fail(data);
    return NextResponse.json(await prismadb.promotion.create({ data }));
  } catch (error) {
    return apiError("[PROMOTION_POST]", error);
  }
};

export const GET = async () => {
  try {
    return NextResponse.json(await prismadb.promotion.findMany());
  } catch (error) {
    return apiError("[PROMOTION_GET]", error);
  }
};
