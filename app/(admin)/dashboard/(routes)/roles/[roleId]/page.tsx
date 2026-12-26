import { notFound } from "next/navigation";
import prismadb from "@/lib/prismadb";
import { EntityForm } from "@/admin/components/crud/entity-form";

export default async function RolePage({ params }: { params: { roleId: string } }) {
  const isNew = params.roleId === "new";
  const item = isNew ? null : await prismadb.role.findUnique({ where: { id: params.roleId } });
  if (!isNew && !item) notFound();
  return (
    <EntityForm
      title={item ? "Sửa vai trò" : "Thêm vai trò"}
      isEdit={!!item}
      fields={[
        { name: "key", label: "Mã vai trò", required: true, placeholder: "STAFF", hint: "Mã ADMIN và CUSTOMER không được đổi hoặc xoá" },
        { name: "value", label: "Tên hiển thị", required: true, placeholder: "Nhân viên" },
      ]}
      initial={{ key: item?.key ?? "", value: item?.value ?? "" }}
      apiPath={item ? `/api/roles/${item.id}` : "/api/roles"}
      listPath="/dashboard/roles"
    />
  );
}
