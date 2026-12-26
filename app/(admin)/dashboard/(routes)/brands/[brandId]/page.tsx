import { notFound } from "next/navigation";
import prismadb from "@/lib/prismadb";
import { EntityForm } from "@/admin/components/crud/entity-form";

export default async function EditPage({ params }: { params: { brandId: string } }) {
  const isNew = params.brandId === "new";
  const item = isNew ? null : await prismadb.brand.findUnique({ where: { id: params.brandId } });
  if (!isNew && !item) notFound();
  return (
    <EntityForm
      title={item ? "Sửa thương hiệu" : "Thêm thương hiệu"}
      isEdit={!!item}
      fields={[{ name: "name", label: "Tên thương hiệu", required: true }]}
      initial={{ name: item?.name ?? "" }}
      apiPath={item ? `/api/brands/${item.id}` : "/api/brands"}
      listPath="/dashboard/brands"
    />
  );
}
