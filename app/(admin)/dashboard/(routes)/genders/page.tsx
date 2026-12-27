import prismadb from "@/lib/prismadb";
import { EntityList } from "@/admin/components/crud/entity-list";
import { formatDate } from "@/admin/lib/format";

export default async function ListPage() {
  const items = await prismadb.gender.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <EntityList
      title="Nhóm hàng"
      description="Nhóm khách hàng của danh mục"
      newHref="/dashboard/genders/new"
      columns={[{ key: "name", label: "Tên nhóm hàng" }, { key: "createdAt", label: "Ngày tạo" }]}
      rows={items.map((item) => ({
        id: item.id,
        name: item.name,
        createdAt: formatDate(item.createdAt),
        editHref: `/dashboard/genders/${item.id}`,
        apiPath: `/api/genders/${item.id}`,
      }))}
    />
  );
}
