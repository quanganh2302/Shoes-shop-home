import { notFound } from "next/navigation";
import prismadb from "@/lib/prismadb";
import { EntityForm } from "@/admin/components/crud/entity-form";

export default async function UserPage({ params }: { params: { email: string } }) {
  const email = decodeURIComponent(params.email);
  const isNew = email === "new";
  const user = isNew
    ? null
    : await prismadb.user.findUnique({ where: { email }, select: { email: true, userName: true, phoneNumber: true, roleKey: true } });
  if (!isNew && !user) notFound();
  const roles = await prismadb.role.findMany({ orderBy: { value: "asc" } });
  const emails = user ? [] : (await prismadb.user.findMany({ select: { email: true } })).map((u) => u.email.toLowerCase());
  return (
    <EntityForm
      title={user ? `Sửa tài khoản ${user.email}` : "Thêm người dùng"}
      isEdit={!!user}
      fields={[
        ...(user ? [] : [{ name: "email", label: "Email", type: "email" as const, required: true }]),
        { name: "userName", label: "Họ tên" },
        { name: "phoneNumber", label: "Số điện thoại", type: "tel" },
        { name: "roleKey", label: "Vai trò", type: "select", required: true, options: roles.map((r) => ({ value: r.key, label: r.value })) },
        { name: "password", label: "Mật khẩu", type: "password", required: !user, hint: user ? "Để trống nếu giữ mật khẩu cũ" : undefined },
      ]}
      initial={{
        email: "",
        userName: user?.userName ?? "",
        phoneNumber: user?.phoneNumber ?? "",
        roleKey: user?.roleKey ?? "",
        password: "",
      }}
      taken={{ email: emails }}
      apiPath={user ? `/api/users/${encodeURIComponent(user.email)}` : "/api/users"}
      listPath="/dashboard/users"
    />
  );
}
