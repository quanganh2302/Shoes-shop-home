import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail, text } from "@/admin/lib/api-error";

export const dynamic = "force-dynamic";

export const POST = async (req: Request) => {
  try {
    const name = text((await req.json()).name);
    if (!name) return fail("Vui lòng nhập tên thương hiệu");
    return NextResponse.json(await prismadb.brand.create({ data: { name } }));
  } catch (error) {
    return apiError("[brand POST]", error, { unique: "Tên thương hiệu đã tồn tại" });
  }
};

export const GET = async () => {
  try {
    return NextResponse.json(await prismadb.brand.findMany());
  } catch (error) {
    return apiError("[brand GET]", error);
  }
};
