import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail, text } from "@/admin/lib/api-error";

type Context = { params: { sizeId: string } };

export const PATCH = async (req: Request, { params }: Context) => {
  try {
    const value = text((await req.json()).value);
    if (!value) return fail("Vui lòng nhập size");
    return NextResponse.json(await prismadb.size.update({ where: { id: params.sizeId }, data: { value } }));
  } catch (error) {
    return apiError("[SIZE_PATCH]", error, { unique: "Size này đã tồn tại" });
  }
};

export const DELETE = async (_req: Request, { params }: Context) => {
  try {
    return NextResponse.json(await prismadb.size.delete({ where: { id: params.sizeId } }));
  } catch (error) {
    return apiError("[SIZE_DELETE]", error, { inUse: "Không thể xoá: size này đang có tồn kho" });
  }
};
