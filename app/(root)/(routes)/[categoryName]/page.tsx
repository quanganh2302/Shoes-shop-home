import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductListing from "@/components/listing/product-listing";
import { pageMetadata } from "@/lib/seo";
import { getShopCategories, getShopProducts } from "@/lib/shop";
import { ACCESSORIES, GROUP_HREF } from "@/lib/shop-types";

export const dynamic = "force-dynamic";

interface Props {
  params: { categoryName: string };
}

const loadCategories = cache(getShopCategories);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = (await loadCategories()).find((c) => c.slug === params.categoryName);
  if (!category) return { title: "Không tìm thấy danh mục | Wonders Shop" };
  return pageMetadata({
    title: `${category.name} | Wonders Shop`,
    description: `${category.name} tại Wonders, lọc theo ${category.genderName === ACCESSORIES ? "" : "size, "}màu và khoảng giá.`,
    path: `/${category.slug}`,
  });
}

const CategoryPage = async ({ params }: Props) => {
  const categories = await loadCategories();
  const category = categories.find((c) => c.slug === params.categoryName);
  if (!category) notFound();

  return (
    <ProductListing
      key={category.slug}
      title={category.name}
      products={await getShopProducts({ categorySlug: category.slug })}
      categories={categories.filter((c) => c.genderName === category.genderName && c.id !== category.id)}
      breadcrumb={[
        { label: category.genderName, href: GROUP_HREF[category.genderName] ?? "/tat-ca" },
        { label: category.name },
      ]}
    />
  );
};

export default CategoryPage;
