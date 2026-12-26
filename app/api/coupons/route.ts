import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail } from "@/admin/lib/api-error";
import { couponInput } from "@/admin/lib/coupon-input";

export const POST = async (req: Request) => {
  try {
    const data = couponInput(await req.json());
    if (typeof data === "string") return fail(data);
    return NextResponse.json(await prismadb.coupon.create({ data }));
  } catch (error) {
    return apiError("[COUPON_POST]", error, { unique: "Mã này đã tồn tại" });
  }
};
