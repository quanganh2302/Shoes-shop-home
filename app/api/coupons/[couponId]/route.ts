import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail } from "@/admin/lib/api-error";
import { couponInput } from "@/admin/lib/coupon-input";

type Context = { params: { couponId: string } };

export const PATCH = async (req: Request, { params }: Context) => {
  try {
    const data = couponInput(await req.json());
    if (typeof data === "string") return fail(data);
    return NextResponse.json(await prismadb.coupon.update({ where: { id: params.couponId }, data }));
  } catch (error) {
    return apiError("[COUPON_PATCH]", error, { unique: "Mã này đã tồn tại" });
  }
};

export const DELETE = async (_req: Request, { params }: Context) => {
  try {
    return NextResponse.json(await prismadb.coupon.delete({ where: { id: params.couponId } }));
  } catch (error) {
    return apiError("[COUPON_DELETE]", error);
  }
};
