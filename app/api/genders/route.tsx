import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail, text } from "@/admin/lib/api-error";

export const dynamic = "force-dynamic";

export const POST = async (req: Request) => {
  try {
    const name = text((await req.json()).name);
    if (!name) return fail("Vui lòng nhập tên nhóm hàng");
    return NextResponse.json(await prismadb.gender.create({ data: { name } }));
  } catch (error) {
    return apiError("[gender POST]", error, { unique: "Tên nhóm hàng đã tồn tại" });
  }
};

export const GET = async () => {
  try {
    return NextResponse.json(await prismadb.gender.findMany());
  } catch (error) {
    return apiError("[gender GET]", error);
  }
};
