import { NextResponse } from "next/server";
import { OrderError } from "@/lib/orders";
import { createReview, reviewInput } from "@/lib/reviews";

export const POST = async (req: Request) => {
  const parsed = reviewInput.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return new NextResponse(parsed.error.issues[0].message, { status: 400 });
  try {
    await createReview(parsed.data);
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof OrderError) return new NextResponse(error.message, { status: 409 });
    console.log("[REVIEW_POST]", error);
    return new NextResponse("Chưa gửi được đánh giá, vui lòng thử lại", { status: 500 });
  }
};
