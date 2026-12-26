import { NextResponse } from "next/server";
import { getSession, hashPassword } from "@/lib/auth";
import prismadb from "@/lib/prismadb";

export const dynamic = "force-dynamic";

const publicFields = { id: true, email: true, userName: true, phoneNumber: true, roleKey: true, createdAt: true };
type Context = { params: { email: string } };
const emailOf = ({ params }: Context) => decodeURIComponent(params.email);

export const GET = async (_req: Request, context: Context) => {
  const user = await prismadb.user.findUnique({ where: { email: emailOf(context) }, select: publicFields });
  return user ? NextResponse.json(user) : new NextResponse("Not found", { status: 404 });
};

// Bỏ trống password để giữ mật khẩu cũ.
export const PATCH = async (req: Request, context: Context) => {
  try {
    const { phoneNumber, password, userName, roleKey } = await req.json();
    const email = emailOf(context);
    if ((await getSession())?.email === email && roleKey && roleKey !== "ADMIN") {
      return new NextResponse("Không thể tự bỏ quyền quản trị của mình", { status: 409 });
    }
    const user = await prismadb.user.update({
      where: { email },
      data: { phoneNumber, userName, roleKey, password: password ? await hashPassword(password) : undefined },
      select: publicFields,
    });
    return NextResponse.json(user);
  } catch (error) {
    console.log("[USER_UPDATE]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
};

export const DELETE = async (_req: Request, context: Context) => {
  try {
    const email = emailOf(context);
    if ((await getSession())?.email === email) {
      return new NextResponse("Không thể tự xoá tài khoản đang đăng nhập", { status: 409 });
    }
    return NextResponse.json(await prismadb.user.delete({ where: { email }, select: publicFields }));
  } catch (error) {
    console.log("[USER_DELETE]", error);
    return new NextResponse("Internal error", { status: 500 });
  }
};
