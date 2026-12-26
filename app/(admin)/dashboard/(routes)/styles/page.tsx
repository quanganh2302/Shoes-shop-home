import prismadb from "@/lib/prismadb";
import { EntityList } from "@/admin/components/crud/entity-list";
import { formatDate } from "@/admin/lib/format";

export default async function ListPage() {
  const items = await prismadb.style.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <EntityList
      title="Kiểu dáng"
      description="Quản lý các kiểu dáng giày"
      newHref="/dashboard/styles/new"
      columns={[{ key: "name", label: "Tên kiểu dáng" }, { key: "createdAt", label: "Ngày tạo" }]}
      rows={items.map((item) => ({
        id: item.id,
        name: item.name,
        createdAt: formatDate(item.createdAt),
        editHref: `/dashboard/styles/${item.id}`,
        apiPath: `/api/styles/${item.id}`,
      }))}
    />
  );
}
