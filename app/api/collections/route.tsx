import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail, text } from "@/admin/lib/api-error";

export const dynamic = "force-dynamic";

export const POST = async (req: Request) => {
  try {
    const name = text((await req.json()).name);
    if (!name) return fail("Vui lòng nhập tên bộ sưu tập");
    return NextResponse.json(await prismadb.collection.create({ data: { name } }));
  } catch (error) {
    return apiError("[collection POST]", error, { unique: "Tên bộ sưu tập đã tồn tại" });
  }
};

export const GET = async () => {
  try {
    return NextResponse.json(await prismadb.collection.findMany());
  } catch (error) {
    return apiError("[collection GET]", error);
  }
};
