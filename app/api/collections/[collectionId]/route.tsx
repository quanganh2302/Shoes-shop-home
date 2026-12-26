import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError, fail, text } from "@/admin/lib/api-error";

type Context = { params: { collectionId: string } };

export const PATCH = async (req: Request, { params }: Context) => {
  try {
    const name = text((await req.json()).name);
    if (!name) return fail("Vui lòng nhập tên bộ sưu tập");
    return NextResponse.json(await prismadb.collection.update({ where: { id: params.collectionId }, data: { name } }));
  } catch (error) {
    return apiError("[collection PATCH]", error, { unique: "Tên bộ sưu tập đã tồn tại" });
  }
};

export const DELETE = async (_req: Request, { params }: Context) => {
  try {
    return NextResponse.json(await prismadb.collection.delete({ where: { id: params.collectionId } }));
  } catch (error) {
    return apiError("[collection DELETE]", error, { inUse: "Không thể xoá: bộ sưu tập này còn sản phẩm" });
  }
};
