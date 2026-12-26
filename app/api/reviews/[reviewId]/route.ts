import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail } from "@/admin/lib/api-error";

type Context = { params: { reviewId: string } };

// Body: { status: "APPROVED" | "HIDDEN" }
export const PATCH = async (req: Request, { params }: Context) => {
  try {
    const { status } = await req.json();
    if (status !== "APPROVED" && status !== "HIDDEN") return fail("Dữ liệu chưa đúng");
    await prismadb.review.update({ where: { id: params.reviewId }, data: { status } });
    return NextResponse.json({ status });
  } catch (error) {
    return apiError("[REVIEW_PATCH]", error);
  }
};
