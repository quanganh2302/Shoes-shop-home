import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail, text } from "@/admin/lib/api-error";

export const dynamic = "force-dynamic";

export const POST = async (req: Request) => {
  try {
    const name = text((await req.json()).name);
    if (!name) return fail("Vui lòng nhập tên kiểu dáng");
    return NextResponse.json(await prismadb.style.create({ data: { name } }));
  } catch (error) {
    return apiError("[style POST]", error, { unique: "Tên kiểu dáng đã tồn tại" });
  }
};

export const GET = async () => {
  try {
    return NextResponse.json(await prismadb.style.findMany());
  } catch (error) {
    return apiError("[style GET]", error);
  }
};
