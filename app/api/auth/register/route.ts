import { NextResponse } from "next/server";
import { z } from "zod";
import { CUSTOMER_ROLE, hashPassword, startSession } from "@/lib/auth";
import prismadb from "@/lib/prismadb";

// Không nhận vai trò từ người dùng: tài khoản tự đăng ký luôn là khách hàng.
const input = z.object({
  name: z.string().trim().min(2, "Vui lòng nhập họ tên").max(80),
  email: z.string().trim().toLowerCase().email("Email chưa đúng").max(120),
  password: z.string().min(8, "Mật khẩu cần ít nhất 8 ký tự").max(72),
});

export const POST = async (req: Request) => {
  const parsed = input.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return new NextResponse(parsed.error.issues[0].message, { status: 400 });
  const { name, email, password } = parsed.data;
  if (await prismadb.user.findUnique({ where: { email } })) {
    return new NextResponse("Email này đã có tài khoản", { status: 409 });
  }
  const user = await prismadb.user.create({
    data: { email, userName: name, password: await hashPassword(password), roleKey: CUSTOMER_ROLE },
  });
  await startSession({ userId: user.id, email, name, role: user.roleKey });
  return NextResponse.json({ name, email, role: user.roleKey });
};
