import prismadb from "@/lib/prismadb";
import { EntityList } from "@/admin/components/crud/entity-list";
import { formatDate } from "@/admin/lib/format";

export default async function CategoriesPage() {
  const items = await prismadb.category.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <EntityList
      title="Danh mục"
      description="Quản lý danh mục sản phẩm theo giới tính"
      newHref="/dashboard/categories/new"
      columns={[
        { key: "name", label: "Tên danh mục" },
        { key: "genderName", label: "Giới tính" },
        { key: "slug", label: "Đường dẫn" },
        { key: "createdAt", label: "Ngày tạo" },
      ]}
      rows={items.map((item) => ({
        id: item.id,
        name: item.name,
        genderName: item.genderName,
        slug: item.slug,
        createdAt: formatDate(item.createdAt),
        editHref: `/dashboard/categories/${item.id}`,
        apiPath: `/api/categories/${item.id}`,
      }))}
    />
  );
}
