import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { slugify } from "@/lib/format";
import { apiError, fail, text } from "@/admin/lib/api-error";

export const dynamic = "force-dynamic";

export const POST = async (req: Request) => {
  try {
    const body = await req.json();
    const name = text(body.name);
    const genderName = text(body.genderName);
    if (!name) return fail("Vui lòng nhập tên danh mục");
    if (!genderName) return fail("Vui lòng chọn nhóm hàng");
    return NextResponse.json(await prismadb.category.create({ data: { name, genderName, slug: slugify(name) } }));
  } catch (error) {
    return apiError("[CATEGORY_POST]", error, { unique: "Tên danh mục đã tồn tại" });
  }
};

export const GET = async () => {
  try {
    return NextResponse.json(await prismadb.category.findMany());
  } catch (error) {
    return apiError("[CATEGORY_GET]", error);
  }
};
