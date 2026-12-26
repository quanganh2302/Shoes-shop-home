import prismadb from "@/lib/prismadb";
import { EntityList } from "@/admin/components/crud/entity-list";
import { formatDate } from "@/admin/lib/format";

export default async function ColorsPage() {
  const items = await prismadb.color.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <EntityList
      title="Màu sắc"
      description="Quản lý các màu của giày"
      newHref="/dashboard/colors/new"
      columns={[
        { key: "name", label: "Tên màu" },
        { key: "value", label: "Mã màu", type: "color" },
        { key: "createdAt", label: "Ngày tạo" },
      ]}
      rows={items.map((item) => ({
        id: item.id,
        name: item.name,
        value: item.value,
        createdAt: formatDate(item.createdAt),
        editHref: `/dashboard/colors/${item.id}`,
        apiPath: `/api/colors/${item.id}`,
      }))}
    />
  );
}
