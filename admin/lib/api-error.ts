// Đổi lỗi Prisma thành câu tiếng Việt cho các API quản trị.
import { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";

export const fail = (message: string, status = 400) => new NextResponse(message, { status });

const IN_USE = "Dữ liệu đang được sử dụng hoặc liên kết không hợp lệ";

export function apiError(tag: string, error: unknown, messages: { unique?: string; inUse?: string } = {}) {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") return fail(messages.unique ?? "Giá trị này đã tồn tại", 409);
    if (error.code === "P2003" || error.code === "P2014") {
      return fail(messages.inUse ?? IN_USE, 409);
    }
    if (error.code === "P2025") return fail("Không tìm thấy dữ liệu, hãy tải lại trang", 404);
  }
  // Postgres bản mới báo ON DELETE RESTRICT bằng mã 23001, Prisma 5 chưa đổi thành P2003.
  if (error instanceof Prisma.PrismaClientUnknownRequestError && /23001|23503|foreign key constraint/i.test(error.message)) {
    return fail(messages.inUse ?? IN_USE, 409);
  }
  if (error instanceof Prisma.PrismaClientValidationError || error instanceof SyntaxError) {
    return fail("Dữ liệu chưa đúng định dạng");
  }
  console.log(tag, error);
  return fail("Có lỗi xảy ra trên máy chủ", 500);
}

/** Chuỗi đã cắt khoảng trắng, rỗng nếu không phải chuỗi. */
export const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
