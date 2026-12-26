import prismadb from "@/lib/prismadb";
import { EntityList } from "@/admin/components/crud/entity-list";
import { formatDate } from "@/admin/lib/format";

export default async function ListPage() {
  const items = await prismadb.brand.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <EntityList
      title="Thương hiệu"
      description="Quản lý các thương hiệu giày"
      newHref="/dashboard/brands/new"
      columns={[{ key: "name", label: "Tên thương hiệu" }, { key: "createdAt", label: "Ngày tạo" }]}
      rows={items.map((item) => ({
        id: item.id,
        name: item.name,
        createdAt: formatDate(item.createdAt),
        editHref: `/dashboard/brands/${item.id}`,
        apiPath: `/api/brands/${item.id}`,
      }))}
    />
  );
}
