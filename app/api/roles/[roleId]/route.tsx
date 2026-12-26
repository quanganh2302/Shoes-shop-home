import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { ADMIN_ROLE, CUSTOMER_ROLE } from "@/lib/auth";
import { apiError, fail, text } from "@/admin/lib/api-error";

type Context = { params: { roleId: string } };

// Đăng nhập và đăng ký phụ thuộc vào hai mã này.
const systemKey = async (id: string) => {
  const role = await prismadb.role.findUnique({ where: { id }, select: { key: true } });
  return role?.key === ADMIN_ROLE || role?.key === CUSTOMER_ROLE ? role.key : null;
};

export const PATCH = async (req: Request, { params }: Context) => {
  try {
    const body = await req.json();
    const key = text(body.key).toUpperCase();
    const value = text(body.value);
    if (!key) return fail("Vui lòng nhập mã vai trò");
    if (!value) return fail("Vui lòng nhập tên hiển thị");
    const system = await systemKey(params.roleId);
    if (system && system !== key) return fail(`Không thể đổi mã vai trò hệ thống ${system}`, 409);
    return NextResponse.json(await prismadb.role.update({ where: { id: params.roleId }, data: { key, value } }));
  } catch (error) {
    return apiError("[ROLE_PATCH]", error, { unique: "Mã vai trò đã tồn tại" });
  }
};

export const DELETE = async (_req: Request, { params }: Context) => {
  try {
    const system = await systemKey(params.roleId);
    if (system) return fail(`Không thể xoá vai trò hệ thống ${system}`, 409);
    return NextResponse.json(await prismadb.role.delete({ where: { id: params.roleId } }));
  } catch (error) {
    return apiError("[ROLE_DELETE]", error, { inUse: "Không thể xoá: còn tài khoản thuộc vai trò này" });
  }
};
