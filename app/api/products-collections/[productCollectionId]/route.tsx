import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError } from "@/admin/lib/api-error";
import { linkInput } from "@/admin/lib/link-input";

type Context = { params: { productCollectionId: string } };

export const PATCH = async (req: Request, { params }: Context) => {
  try {
    const data = await linkInput(await req.json(), params.productCollectionId);
    if (data instanceof NextResponse) return data;
    return NextResponse.json(await prismadb.productAndCollection.update({ where: { id: params.productCollectionId }, data }));
  } catch (error) {
    return apiError("[PRODUCT_COLLECTION_PATCH]", error);
  }
};

export const DELETE = async (_req: Request, { params }: Context) => {
  try {
    return NextResponse.json(await prismadb.productAndCollection.delete({ where: { id: params.productCollectionId } }));
  } catch (error) {
    return apiError("[PRODUCT_COLLECTION_DELETE]", error);
  }
};
