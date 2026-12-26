import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail, text } from "@/admin/lib/api-error";

type Context = { params: { brandId: string } };

export const PATCH = async (req: Request, { params }: Context) => {
  try {
    const name = text((await req.json()).name);
    if (!name) return fail("Vui lòng nhập tên thương hiệu");
    return NextResponse.json(await prismadb.brand.update({ where: { id: params.brandId }, data: { name } }));
  } catch (error) {
    return apiError("[brand PATCH]", error, { unique: "Tên thương hiệu đã tồn tại" });
  }
};

export const DELETE = async (_req: Request, { params }: Context) => {
  try {
    return NextResponse.json(await prismadb.brand.delete({ where: { id: params.brandId } }));
  } catch (error) {
    return apiError("[brand DELETE]", error, { inUse: "Không thể xoá: còn sản phẩm thuộc thương hiệu này" });
  }
};
