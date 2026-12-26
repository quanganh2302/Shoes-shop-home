import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail, text } from "@/admin/lib/api-error";

export const dynamic = "force-dynamic";

export const POST = async (req: Request) => {
  try {
    const value = text((await req.json()).value);
    if (!value) return fail("Vui lòng nhập size");
    return NextResponse.json(await prismadb.size.create({ data: { value } }));
  } catch (error) {
    return apiError("[SIZE_POST]", error, { unique: "Size này đã tồn tại" });
  }
};

export const GET = async () => {
  try {
    return NextResponse.json(await prismadb.size.findMany());
  } catch (error) {
    return apiError("[SIZE_GET]", error);
  }
};
