import prismadb from "@/lib/prismadb";
import { formatVnd } from "@/lib/format";
import { ProductList } from "@/admin/components/products/product-list";

export default async function ProductsPage() {
  const products = await prismadb.product.findMany({
    include: { Color: true, category: true, productItem: { select: { qty_in_stoke: true } } },
    orderBy: { createdAt: "desc" },
  });
  return (
    <ProductList
      rows={products.map((p) => ({
        id: p.id,
        name: p.name,
        image: p.avatarURL,
        color: p.Color.name,
        colorValue: p.Color.value,
        sku: p.SKU,
        stock: p.productItem.reduce((sum, item) => sum + Number(item.qty_in_stoke), 0),
        price: formatVnd(Number(p.price)),
        category: p.category.name,
        isFeatured: p.isFeatured,
        isArchived: p.isArchived,
      }))}
    />
  );
}
