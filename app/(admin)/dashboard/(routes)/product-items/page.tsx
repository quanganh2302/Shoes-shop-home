import prismadb from "@/lib/prismadb";
import { EntityList } from "@/admin/components/crud/entity-list";
import { formatDate } from "@/admin/lib/format";

export default async function ProductItemsPage() {
  const items = await prismadb.productItem.findMany({
    include: { Product: { include: { Color: true } } },
    orderBy: [{ Product: { name: "asc" } }, { productId: "asc" }, { sizeValue: "asc" }],
  });
  return (
    <EntityList
      title="Tồn kho theo size"
      description="Số lượng còn lại của từng màu và size"
      newHref="/dashboard/product-items/new"
      columns={[
        { key: "product", label: "Sản phẩm" },
        { key: "color", label: "Màu" },
        { key: "sku", label: "SKU" },
        { key: "size", label: "Size" },
        { key: "quantity", label: "Số lượng" },
        { key: "updatedAt", label: "Cập nhật" },
      ]}
      rows={items.map((item) => ({
        id: item.id,
        name: `${item.Product.name} - ${item.Product.Color.name}, size ${item.sizeValue}`,
        product: item.Product.name,
        color: item.Product.Color.name,
        sku: item.Product.SKU,
        size: item.sizeValue,
        quantity: String(Number(item.qty_in_stoke)),
        updatedAt: formatDate(item.updatedAt),
        editHref: `/dashboard/product-items/${item.id}`,
        apiPath: `/api/product-items/${item.id}`,
      }))}
    />
  );
}
