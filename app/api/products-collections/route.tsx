import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { apiError } from "@/admin/lib/api-error";
import { linkInput } from "@/admin/lib/link-input";

export const dynamic = "force-dynamic";

export const POST = async (req: Request) => {
  try {
    const data = await linkInput(await req.json());
    if (data instanceof NextResponse) return data;
    return NextResponse.json(await prismadb.productAndCollection.create({ data }));
  } catch (error) {
    return apiError("[PRODUCT_COLLECTION_POST]", error);
  }
};

export const GET = async () => {
  try {
    return NextResponse.json(await prismadb.productAndCollection.findMany());
  } catch (error) {
    return apiError("[PRODUCT_COLLECTION_GET]", error);
  }
};
