import { notFound } from "next/navigation";
import prismadb from "@/lib/prismadb";
import { EntityForm } from "@/admin/components/crud/entity-form";

export default async function ColorPage({ params }: { params: { colorId: string } }) {
  const isNew = params.colorId === "new";
  const item = isNew ? null : await prismadb.color.findUnique({ where: { id: params.colorId } });
  if (!isNew && !item) notFound();
  return (
    <EntityForm
      title={item ? "Sửa màu" : "Thêm màu"}
      isEdit={!!item}
      fields={[
        { name: "name", label: "Tên màu", required: true },
        { name: "value", label: "Mã màu", type: "color", required: true, placeholder: "#1c1c1c", hint: "Dạng #RRGGBB" },
      ]}
      initial={{ name: item?.name ?? "", value: item?.value ?? "" }}
      apiPath={item ? `/api/colors/${item.id}` : "/api/colors"}
      listPath="/dashboard/colors"
    />
  );
}
