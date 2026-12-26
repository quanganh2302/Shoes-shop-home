// npm run db:seed  — nạp dữ liệu mẫu và tạo tài khoản quản trị.
import { randomBytes } from "crypto";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { seedDemo } from "../lib/demo-seed";

const prisma = new PrismaClient();

async function main() {
  await prisma.role.upsert({ where: { key: "ADMIN" }, update: {}, create: { key: "ADMIN", value: "Quản trị viên" } });
  await prisma.role.upsert({ where: { key: "CUSTOMER" }, update: {}, create: { key: "CUSTOMER", value: "Khách hàng" } });

  const email = (process.env.SEED_ADMIN_EMAIL || "admin@wonders.demo").toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email } });
  if (!existing || process.env.SEED_ADMIN_PASSWORD) {
    const plain = process.env.SEED_ADMIN_PASSWORD || randomBytes(9).toString("base64url");
    const password = await bcrypt.hash(plain, 10);
    await prisma.user.upsert({
      where: { email },
      update: { password, roleKey: "ADMIN" },
      create: { email, password, userName: "Quản trị viên", roleKey: "ADMIN" },
    });
    console.log(`Tài khoản admin: ${email}${process.env.SEED_ADMIN_PASSWORD ? "" : `  mật khẩu: ${plain}  (chỉ hiện một lần)`}`);
  }
  console.log("Đã nạp:", await seedDemo(prisma));
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
