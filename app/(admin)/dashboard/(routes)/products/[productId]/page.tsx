import { notFound } from "next/navigation";
import prismadb from "@/lib/prismadb";
import { slugify } from "@/lib/format";
import { ProductForm } from "@/admin/components/products/product-form";

export default async function ProductPage({ params, searchParams }: { params: { productId: string }; searchParams: { from?: string } }) {
  const isNew = params.productId === "new";
  const sourceId = isNew ? (typeof searchParams.from === "string" ? searchParams.from : undefined) : params.productId;
  const product = sourceId ? await prismadb.product.findUnique({ where: { id: sourceId }, include: { productItem: true } }) : null;
  if (!isNew && !product) notFound();

  const byName = { orderBy: { name: "asc" as const } };
  const [categories, brands, styles, colors, promotions, sizes] = await Promise.all([
    prismadb.category.findMany(byName),
    prismadb.brand.findMany(byName),
    prismadb.style.findMany(byName),
    prismadb.color.findMany(byName),
    prismadb.promotion.findMany(byName),
    prismadb.size.findMany({ orderBy: { value: "asc" } }),
  ]);
  const options = (list: { id: string; name: string }[]) => list.map((i) => ({ value: i.id, label: i.name }));
  const copy = isNew && !!product;

  return (
    <ProductForm
      // Đổi key để form nạp lại khi chuyển giữa sửa và "thêm màu khác"
      key={`${params.productId}-${sourceId ?? ""}`}
      productId={isNew ? null : params.productId}
      linkFromId={copy ? product.id : undefined}
      initial={{
        name: product?.name ?? "",
        modelCode: product?.modelCode ?? (copy ? slugify(product.SKU) : ""),
        SKU: copy ? "" : product?.SKU ?? "",
        price: product ? String(Number(product.price)) : "",
        description: product?.description ?? "",
        categoryId: product?.categoryId ?? "",
        brandId: product?.brandId ?? "",
        styleId: product?.styleId ?? "",
        colorId: copy ? "" : product?.colorId ?? "",
        promotionId: product?.promotionId ?? "",
        avatarURL: copy ? "" : product?.avatarURL ?? "",
        images: copy ? [] : product?.images ?? [],
        isFeatured: product?.isFeatured ?? false,
        isArchived: product?.isArchived ?? false,
      }}
      // Thêm màu khác: giữ các size đang bán nhưng số lượng bắt đầu từ 0
      initialStock={Object.fromEntries((product?.productItem ?? []).map((i) => [i.sizeValue, copy ? "0" : String(Number(i.qty_in_stoke))]))}
      sizes={sizes.map((s) => s.value)}
      categories={options(categories)}
      brands={options(brands)}
      styles={options(styles)}
      colors={options(colors)}
      promotions={promotions.map((p) => ({ value: p.id, label: `${p.name} (-${Number(p.discountRate)}%)` }))}
    />
  );
}
