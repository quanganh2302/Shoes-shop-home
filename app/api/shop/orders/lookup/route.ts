import { NextResponse } from "next/server";
import { getOrderByCode } from "@/lib/orders";

export const POST = async (req: Request) => {
  const { code, phone } = await req.json().catch(() => ({}));
  const order = typeof code === "string" ? await getOrderByCode(code) : null;
  if (!order || order.phone !== String(phone ?? "").trim()) {
    return new NextResponse("Không tìm thấy đơn hàng với mã và số điện thoại này", { status: 404 });
  }
  return NextResponse.json(order);
};
