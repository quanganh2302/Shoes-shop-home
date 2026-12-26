import prismadb from "@/lib/prismadb";
import { EntityList } from "@/admin/components/crud/entity-list";
import { formatDate } from "@/admin/lib/format";

export default async function UsersPage() {
  // Chỉ lấy các trường cần hiển thị, không bao giờ gửi mật khẩu xuống trình duyệt.
  const users = await prismadb.user.findMany({
    select: { id: true, email: true, userName: true, phoneNumber: true, createdAt: true, Role: { select: { value: true } } },
    orderBy: { createdAt: "desc" },
  });
  return (
    <EntityList
      title="Người dùng"
      description="Quản lý tài khoản của cửa hàng"
      newHref="/dashboard/users/new"
      columns={[
        { key: "email", label: "Email" },
        { key: "userName", label: "Họ tên" },
        { key: "phoneNumber", label: "Số điện thoại" },
        { key: "role", label: "Vai trò" },
        { key: "createdAt", label: "Ngày tạo" },
      ]}
      rows={users.map((user) => ({
        id: user.id,
        name: user.email,
        email: user.email,
        userName: user.userName ?? "",
        phoneNumber: user.phoneNumber ?? "",
        role: user.Role.value,
        createdAt: formatDate(user.createdAt),
        editHref: `/dashboard/users/${encodeURIComponent(user.email)}`,
        apiPath: `/api/users/${encodeURIComponent(user.email)}`,
      }))}
    />
  );
}
