import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail } from "@/admin/lib/api-error";
import { colorInput } from "@/admin/lib/color-input";

type Context = { params: { colorId: string } };

export const PATCH = async (req: Request, { params }: Context) => {
  try {
    const data = colorInput(await req.json());
    if (typeof data === "string") return fail(data);
    return NextResponse.json(await prismadb.color.update({ where: { id: params.colorId }, data }));
  } catch (error) {
    return apiError("[COLOR_PATCH]", error, { unique: "Tên màu hoặc mã màu đã tồn tại" });
  }
};

export const DELETE = async (_req: Request, { params }: Context) => {
  try {
    return NextResponse.json(await prismadb.color.delete({ where: { id: params.colorId } }));
  } catch (error) {
    return apiError("[COLOR_DELETE]", error, { inUse: "Không thể xoá: còn sản phẩm dùng màu này" });
  }
};
