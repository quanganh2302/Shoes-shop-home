import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail, text } from "@/admin/lib/api-error";

export const dynamic = "force-dynamic";

export const POST = async (req: Request) => {
  try {
    const body = await req.json();
    const key = text(body.key).toUpperCase();
    const value = text(body.value);
    if (!key) return fail("Vui lòng nhập mã vai trò");
    if (!value) return fail("Vui lòng nhập tên hiển thị");
    return NextResponse.json(await prismadb.role.create({ data: { key, value } }));
  } catch (error) {
    return apiError("[ROLE_POST]", error, { unique: "Mã vai trò đã tồn tại" });
  }
};

export const GET = async () => {
  try {
    return NextResponse.json(await prismadb.role.findMany());
  } catch (error) {
    return apiError("[ROLE_GET]", error);
  }
};
