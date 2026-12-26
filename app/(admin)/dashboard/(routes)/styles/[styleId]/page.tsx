import { notFound } from "next/navigation";
import prismadb from "@/lib/prismadb";
import { EntityForm } from "@/admin/components/crud/entity-form";

export default async function EditPage({ params }: { params: { styleId: string } }) {
  const isNew = params.styleId === "new";
  const item = isNew ? null : await prismadb.style.findUnique({ where: { id: params.styleId } });
  if (!isNew && !item) notFound();
  return (
    <EntityForm
      title={item ? "Sửa kiểu dáng" : "Thêm kiểu dáng"}
      isEdit={!!item}
      fields={[{ name: "name", label: "Tên kiểu dáng", required: true }]}
      initial={{ name: item?.name ?? "" }}
      apiPath={item ? `/api/styles/${item.id}` : "/api/styles"}
      listPath="/dashboard/styles"
    />
  );
}
