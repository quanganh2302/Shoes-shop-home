import { notFound } from "next/navigation";
import prismadb from "@/lib/prismadb";
import { EntityForm } from "@/admin/components/crud/entity-form";

export default async function SizePage({ params }: { params: { sizeId: string } }) {
  const isNew = params.sizeId === "new";
  const item = isNew ? null : await prismadb.size.findUnique({ where: { id: params.sizeId } });
  if (!isNew && !item) notFound();
  return (
    <EntityForm
      title={item ? "Sửa size" : "Thêm size"}
      isEdit={!!item}
      fields={[{ name: "value", label: "Size", required: true, placeholder: "42" }]}
      initial={{ value: item?.value ?? "" }}
      apiPath={item ? `/api/sizes/${item.id}` : "/api/sizes"}
      listPath="/dashboard/sizes"
    />
  );
}
