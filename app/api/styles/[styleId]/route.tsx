import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail, text } from "@/admin/lib/api-error";

type Context = { params: { styleId: string } };

export const PATCH = async (req: Request, { params }: Context) => {
  try {
    const name = text((await req.json()).name);
    if (!name) return fail("Vui lòng nhập tên kiểu dáng");
    return NextResponse.json(await prismadb.style.update({ where: { id: params.styleId }, data: { name } }));
  } catch (error) {
    return apiError("[style PATCH]", error, { unique: "Tên kiểu dáng đã tồn tại" });
  }
};

export const DELETE = async (_req: Request, { params }: Context) => {
  try {
    return NextResponse.json(await prismadb.style.delete({ where: { id: params.styleId } }));
  } catch (error) {
    return apiError("[style DELETE]", error, { inUse: "Không thể xoá: còn sản phẩm thuộc kiểu dáng này" });
  }
};
