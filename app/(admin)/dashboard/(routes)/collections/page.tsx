import prismadb from "@/lib/prismadb";
import { EntityList } from "@/admin/components/crud/entity-list";
import { formatDate } from "@/admin/lib/format";

export default async function ListPage() {
  const items = await prismadb.collection.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <EntityList
      title="Bộ sưu tập"
      description="Quản lý các bộ sưu tập hiển thị ở cửa hàng"
      newHref="/dashboard/collections/new"
      columns={[{ key: "name", label: "Tên bộ sưu tập" }, { key: "createdAt", label: "Ngày tạo" }]}
      rows={items.map((item) => ({
        id: item.id,
        name: item.name,
        createdAt: formatDate(item.createdAt),
        editHref: `/dashboard/collections/${item.id}`,
        apiPath: `/api/collections/${item.id}`,
      }))}
    />
  );
}
