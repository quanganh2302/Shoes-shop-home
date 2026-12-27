import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { slugify } from "@/lib/format";
import { apiError, fail, text } from "@/admin/lib/api-error";

export const dynamic = "force-dynamic";

type Context = { params: { categoryId: string } };

export const PATCH = async (req: Request, { params }: Context) => {
  try {
    const body = await req.json();
    const name = text(body.name);
    const genderName = text(body.genderName);
    if (!name) return fail("Vui lòng nhập tên danh mục");
    if (!genderName) return fail("Vui lòng chọn nhóm hàng");
    return NextResponse.json(
      await prismadb.category.update({ where: { id: params.categoryId }, data: { name, genderName, slug: slugify(name) } })
    );
  } catch (error) {
    return apiError("[CATEGORY_PATCH]", error, { unique: "Tên danh mục đã tồn tại" });
  }
};

export const DELETE = async (_req: Request, { params }: Context) => {
  try {
    return NextResponse.json(await prismadb.category.delete({ where: { id: params.categoryId } }));
  } catch (error) {
    return apiError("[CATEGORY_DELETE]", error, { inUse: "Không thể xoá: còn sản phẩm thuộc danh mục này" });
  }
};

export const GET = async (_req: Request, { params }: Context) => {
  try {
    return NextResponse.json(await prismadb.category.findUnique({ where: { id: params.categoryId } }));
  } catch (error) {
    return apiError("[CATEGORY_GET]", error);
  }
};
