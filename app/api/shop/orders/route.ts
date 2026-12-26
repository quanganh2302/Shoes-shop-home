import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { OrderError, createOrder, orderInput } from "@/lib/orders";

export const POST = async (req: Request) => {
  const parsed = orderInput.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return new NextResponse(parsed.error.issues[0].message, { status: 400 });
  try {
    const session = await getSession();
    return NextResponse.json(await createOrder(parsed.data, session?.userId));
  } catch (error) {
    if (error instanceof OrderError) return new NextResponse(error.message, { status: 409 });
    console.log("[ORDER_POST]", error);
    return new NextResponse("Chưa đặt được hàng, vui lòng thử lại", { status: 500 });
  }
};
