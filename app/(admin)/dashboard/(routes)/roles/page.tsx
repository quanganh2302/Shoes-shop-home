import prismadb from "@/lib/prismadb";
import { EntityList } from "@/admin/components/crud/entity-list";
import { formatDate } from "@/admin/lib/format";

export default async function RolesPage() {
  const items = await prismadb.role.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <EntityList
      title="Vai trò"
      description="Vai trò của tài khoản. ADMIN được vào trang quản trị."
      newHref="/dashboard/roles/new"
      columns={[
        { key: "key", label: "Mã vai trò" },
        { key: "value", label: "Tên hiển thị" },
        { key: "createdAt", label: "Ngày tạo" },
      ]}
      rows={items.map((item) => ({
        id: item.id,
        name: item.value,
        key: item.key,
        value: item.value,
        createdAt: formatDate(item.createdAt),
        editHref: `/dashboard/roles/${item.id}`,
        apiPath: `/api/roles/${item.id}`,
      }))}
    />
  );
}
