import prismadb from "@/lib/prismadb";
import { EntityList } from "@/admin/components/crud/entity-list";
import { formatDate } from "@/admin/lib/format";

export default async function ProductsCollectionsPage() {
  const items = await prismadb.productAndCollection.findMany({
    include: { Collection: true, Product: { include: { Color: true } } },
    orderBy: { createdAt: "desc" },
  });
  return (
    <EntityList
      title="Sản phẩm trong bộ sưu tập"
      description="Gắn sản phẩm vào các bộ sưu tập"
      newHref="/dashboard/products-collections/new"
      columns={[
        { key: "product", label: "Sản phẩm" },
        { key: "color", label: "Màu" },
        { key: "collection", label: "Bộ sưu tập" },
        { key: "createdAt", label: "Ngày thêm" },
      ]}
      rows={items.map((item) => ({
        id: item.id,
        name: `${item.Product.name} (${item.Product.Color.name}) trong ${item.Collection.name}`,
        product: item.Product.name,
        color: item.Product.Color.name,
        collection: item.Collection.name,
        createdAt: formatDate(item.createdAt),
        editHref: `/dashboard/products-collections/${item.id}`,
        apiPath: `/api/products-collections/${item.id}`,
      }))}
    />
  );
}
