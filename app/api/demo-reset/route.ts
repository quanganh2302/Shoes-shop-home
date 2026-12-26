import { NextResponse } from "next/server";
import { seedDemo } from "@/lib/demo-seed";
import prismadb from "@/lib/prismadb";

export const maxDuration = 60;

// Chỉ ADMIN (xem middleware.ts). Đưa sản phẩm và đơn hàng về dữ liệu mẫu, giữ nguyên tài khoản.
export const POST = async () => {
  try {
    return NextResponse.json(await seedDemo(prismadb));
  } catch (error) {
    console.log("[DEMO_RESET]", error);
    return new NextResponse("Chưa khôi phục được dữ liệu", { status: 500 });
  }
};
