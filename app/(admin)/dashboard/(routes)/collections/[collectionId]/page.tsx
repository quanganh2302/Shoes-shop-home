import { notFound } from "next/navigation";
import prismadb from "@/lib/prismadb";
import { EntityForm } from "@/admin/components/crud/entity-form";

export default async function EditPage({ params }: { params: { collectionId: string } }) {
  const isNew = params.collectionId === "new";
  const item = isNew ? null : await prismadb.collection.findUnique({ where: { id: params.collectionId } });
  if (!isNew && !item) notFound();
  return (
    <EntityForm
      title={item ? "Sửa bộ sưu tập" : "Thêm bộ sưu tập"}
      isEdit={!!item}
      fields={[{ name: "name", label: "Tên bộ sưu tập", required: true }]}
      initial={{ name: item?.name ?? "" }}
      apiPath={item ? `/api/collections/${item.id}` : "/api/collections"}
      listPath="/dashboard/collections"
    />
  );
}
