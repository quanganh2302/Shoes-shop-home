import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail } from "@/admin/lib/api-error";
import { colorInput } from "@/admin/lib/color-input";

export const dynamic = "force-dynamic";

export const POST = async (req: Request) => {
  try {
    const data = colorInput(await req.json());
    if (typeof data === "string") return fail(data);
    return NextResponse.json(await prismadb.color.create({ data }));
  } catch (error) {
    return apiError("[COLOR_POST]", error, { unique: "Tên màu hoặc mã màu đã tồn tại" });
  }
};

export const GET = async () => {
  try {
    return NextResponse.json(await prismadb.color.findMany());
  } catch (error) {
    return apiError("[COLOR_GET]", error);
  }
};
