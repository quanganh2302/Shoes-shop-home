import prismadb from "@/lib/prismadb";
import { EntityList } from "@/admin/components/crud/entity-list";
import { formatDate } from "@/admin/lib/format";

export default async function SizesPage() {
  const items = await prismadb.size.findMany({ orderBy: { value: "asc" } });
  return (
    <EntityList
      title="Size"
      description="Quản lý các size giày"
      newHref="/dashboard/sizes/new"
      columns={[{ key: "value", label: "Size" }, { key: "createdAt", label: "Ngày tạo" }]}
      rows={items.map((item) => ({
        id: item.id,
        name: `Size ${item.value}`,
        value: item.value,
        createdAt: formatDate(item.createdAt),
        editHref: `/dashboard/sizes/${item.id}`,
        apiPath: `/api/sizes/${item.id}`,
      }))}
    />
  );
}
