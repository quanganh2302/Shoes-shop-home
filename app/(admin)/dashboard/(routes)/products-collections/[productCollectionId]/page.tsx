import { notFound } from "next/navigation";
import prismadb from "@/lib/prismadb";
import { EntityForm } from "@/admin/components/crud/entity-form";
import { productOptions } from "@/admin/lib/options";

export default async function ProductCollectionPage({ params }: { params: { productCollectionId: string } }) {
  const isNew = params.productCollectionId === "new";
  const item = isNew ? null : await prismadb.productAndCollection.findUnique({ where: { id: params.productCollectionId } });
  if (!isNew && !item) notFound();
  const collections = await prismadb.collection.findMany({ orderBy: { name: "asc" } });
  return (
    <EntityForm
      title={item ? "Sửa liên kết bộ sưu tập" : "Thêm sản phẩm vào bộ sưu tập"}
      isEdit={!!item}
      fields={[
        { name: "productId", label: "Sản phẩm", type: "select", required: true, options: await productOptions() },
        { name: "collectionId", label: "Bộ sưu tập", type: "select", required: true, options: collections.map((c) => ({ value: c.id, label: c.name })) },
      ]}
      initial={{ productId: item?.productId ?? "", collectionId: item?.collectionId ?? "" }}
      apiPath={item ? `/api/products-collections/${item.id}` : "/api/products-collections"}
      listPath="/dashboard/products-collections"
    />
  );
}
