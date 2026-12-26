import { NextResponse } from "next/server";
import { z } from "zod";
import { OrderError, changeOrderStatus } from "@/lib/orders";
import prismadb from "@/lib/prismadb";

const input = z.union([
  z.object({ status: z.enum(["CONFIRMED", "SHIPPING", "COMPLETED", "CANCELLED"]) }),
  z.object({ isPaid: z.boolean() }),
]);

// Chỉ ADMIN (xem middleware.ts). Body: { status } hoặc { isPaid }
export const PATCH = async (req: Request, { params }: { params: { orderId: string } }) => {
  const parsed = input.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return new NextResponse("Dữ liệu chưa đúng", { status: 400 });
  try {
    if ("status" in parsed.data) return NextResponse.json(await changeOrderStatus(params.orderId, parsed.data.status));
    const { isPaid } = await prismadb.order.update({ where: { id: params.orderId }, data: { isPaid: parsed.data.isPaid } });
    return NextResponse.json({ isPaid });
  } catch (error) {
    if (error instanceof OrderError) return new NextResponse(error.message, { status: 409 });
    console.log("[ORDER_PATCH]", error);
    return new NextResponse("Chưa cập nhật được đơn hàng", { status: 500 });
  }
};
