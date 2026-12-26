import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail, text } from "@/admin/lib/api-error";

type Context = { params: { genderId: string } };

export const PATCH = async (req: Request, { params }: Context) => {
  try {
    const name = text((await req.json()).name);
    if (!name) return fail("Vui lòng nhập tên giới tính");
    return NextResponse.json(await prismadb.gender.update({ where: { id: params.genderId }, data: { name } }));
  } catch (error) {
    return apiError("[gender PATCH]", error, { unique: "Tên giới tính đã tồn tại" });
  }
};

export const DELETE = async (_req: Request, { params }: Context) => {
  try {
    return NextResponse.json(await prismadb.gender.delete({ where: { id: params.genderId } }));
  } catch (error) {
    return apiError("[gender DELETE]", error, { inUse: "Không thể xoá: còn danh mục thuộc giới tính này" });
  }
};
