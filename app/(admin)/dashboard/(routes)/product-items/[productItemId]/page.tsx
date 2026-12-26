import { notFound } from "next/navigation";
import prismadb from "@/lib/prismadb";
import { EntityForm } from "@/admin/components/crud/entity-form";
import { productOptions } from "@/admin/lib/options";

export default async function ProductItemPage({ params }: { params: { productItemId: string } }) {
  const isNew = params.productItemId === "new";
  const item = isNew ? null : await prismadb.productItem.findUnique({ where: { id: params.productItemId } });
  if (!isNew && !item) notFound();
  const sizes = await prismadb.size.findMany({ orderBy: { value: "asc" } });
  return (
    <EntityForm
      title={item ? "Sửa tồn kho" : "Thêm tồn kho"}
      isEdit={!!item}
      fields={[
        { name: "productId", label: "Sản phẩm", type: "select", required: true, options: await productOptions() },
        { name: "sizeValue", label: "Size", type: "select", required: true, options: sizes.map((s) => ({ value: s.value, label: s.value })) },
        { name: "qty_in_stoke", label: "Số lượng", type: "number", required: true, min: 0 },
      ]}
      initial={{ productId: item?.productId ?? "", sizeValue: item?.sizeValue ?? "", qty_in_stoke: item ? String(Number(item.qty_in_stoke)) : "" }}
      apiPath={item ? `/api/product-items/${item.id}` : "/api/product-items"}
      listPath="/dashboard/product-items"
    />
  );
}
