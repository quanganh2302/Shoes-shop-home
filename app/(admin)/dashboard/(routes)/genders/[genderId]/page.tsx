import { notFound } from "next/navigation";
import prismadb from "@/lib/prismadb";
import { EntityForm } from "@/admin/components/crud/entity-form";

export default async function EditPage({ params }: { params: { genderId: string } }) {
  const isNew = params.genderId === "new";
  const item = isNew ? null : await prismadb.gender.findUnique({ where: { id: params.genderId } });
  if (!isNew && !item) notFound();
  return (
    <EntityForm
      title={item ? "Sửa giới tính" : "Thêm giới tính"}
      isEdit={!!item}
      fields={[{ name: "name", label: "Tên giới tính", required: true }]}
      initial={{ name: item?.name ?? "" }}
      apiPath={item ? `/api/genders/${item.id}` : "/api/genders"}
      listPath="/dashboard/genders"
    />
  );
}
