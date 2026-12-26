import { NextResponse } from "next/server";
import { z } from "zod";
import { checkPassword, startSession } from "@/lib/auth";
import prismadb from "@/lib/prismadb";

const input = z.object({ email: z.string().trim().toLowerCase().email(), password: z.string().min(1).max(72) });
// Hash giả để email không tồn tại cũng tốn thời gian như sai mật khẩu.
const DUMMY = "$2a$10$CwTycUXWue0Thq9StjUM0uJ8yq9h5n1jL6b0b0mC1w1m3n0dX2V7K";

export const POST = async (req: Request) => {
  const parsed = input.safeParse(await req.json().catch(() => null));
  const user = parsed.success ? await prismadb.user.findUnique({ where: { email: parsed.data.email } }) : null;
  const ok = parsed.success && (await checkPassword(parsed.data.password, user?.password ?? DUMMY));
  if (!user || !ok) return new NextResponse("Email hoặc mật khẩu chưa đúng", { status: 401 });
  await startSession({ userId: user.id, email: user.email, name: user.userName ?? user.email, role: user.roleKey });
  return NextResponse.json({ name: user.userName, email: user.email, role: user.roleKey });
};
