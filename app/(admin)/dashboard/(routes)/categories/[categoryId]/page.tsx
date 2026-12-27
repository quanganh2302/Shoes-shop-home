import { notFound } from "next/navigation";
import prismadb from "@/lib/prismadb";
import { EntityForm } from "@/admin/components/crud/entity-form";

export default async function CategoryPage({ params }: { params: { categoryId: string } }) {
  const isNew = params.categoryId === "new";
  const item = isNew ? null : await prismadb.category.findUnique({ where: { id: params.categoryId } });
  if (!isNew && !item) notFound();
  const genders = await prismadb.gender.findMany({ orderBy: { name: "asc" } });
  return (
    <EntityForm
      title={item ? "Sửa danh mục" : "Thêm danh mục"}
      isEdit={!!item}
      fields={[
        { name: "name", label: "Tên danh mục", required: true },
        { name: "genderName", label: "Nhóm hàng", type: "select", required: true, options: genders.map((g) => ({ value: g.name, label: g.name })) },
      ]}
      initial={{ name: item?.name ?? "", genderName: item?.genderName ?? "" }}
      apiPath={item ? `/api/categories/${item.id}` : "/api/categories"}
      listPath="/dashboard/categories"
    />
  );
}
