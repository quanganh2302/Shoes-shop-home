import { NextResponse } from "next/server";
import { z } from "zod";
import { couponDiscount, couponProblem, normalizeCode } from "@/lib/coupon";
import prismadb from "@/lib/prismadb";

export const dynamic = "force-dynamic";

// Mã công khai đang dùng được, để khách chọn nhanh trong giỏ hàng.
export const GET = async () => {
  const now = new Date();
  const coupons = await prismadb.coupon.findMany({
    where: { isPublic: true, startDate: { lte: now }, endDate: { gte: now } },
    orderBy: { minSubtotal: "asc" },
  });
  return NextResponse.json(
    coupons
      .filter((c) => c.usageLimit === null || c.usedCount < c.usageLimit)
      .map(({ code, description, minSubtotal }) => ({ code, description, minSubtotal }))
  );
};

const input = z.object({ code: z.string().trim().min(1, "Vui lòng nhập mã giảm giá").max(30, "Mã giảm giá không đúng"), subtotal: z.number().int().min(0) });

// Chỉ để xem trước số tiền giảm; lúc đặt hàng server tính lại từ đầu.
export const POST = async (req: Request) => {
  const parsed = input.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return new NextResponse(parsed.error.issues[0].message, { status: 400 });
  const { code, subtotal } = parsed.data;
  const coupon = await prismadb.coupon.findUnique({ where: { code: normalizeCode(code) } });
  const problem = couponProblem(coupon, subtotal);
  if (!coupon || problem) return new NextResponse(problem, { status: 409 });
  return NextResponse.json({ code: coupon.code, discount: couponDiscount(coupon, subtotal) });
};
