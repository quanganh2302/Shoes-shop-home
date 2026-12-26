import { NextResponse } from "next/server";
import { hashPassword } from "@/lib/auth";
import prismadb from "@/lib/prismadb";

export const dynamic = "force-dynamic";

const publicFields = { id: true, email: true, userName: true, phoneNumber: true, roleKey: true, createdAt: true };

export const POST = async (req: Request) => {
  try {
    const { email, password, phoneNumber, roleKey, userName } = await req.json();
    if (!email) return new NextResponse("Email is required", { status: 400 });
    if (!password) return new NextResponse("Password is required", { status: 400 });
    if (!roleKey) return new NextResponse("Role is required", { status: 400 });
    const user = await prismadb.user.create({
      data: { email: email.trim().toLowerCase(), password: await hashPassword(password), phoneNumber, userName, roleKey },
      select: publicFields,
    });
    return NextResponse.json(user);
  } catch (error) {
    console.log("[USER_POST]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
};

export const GET = async () => {
  try {
    return NextResponse.json(await prismadb.user.findMany({ select: publicFields }));
  } catch (error) {
    console.log("[USER_GET]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
};
