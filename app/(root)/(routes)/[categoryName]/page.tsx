import { notFound } from "next/navigation";
import ProductListing from "@/components/listing/product-listing";
import { getShopCategories, getShopProducts } from "@/lib/shop";

export const dynamic = "force-dynamic";

const GENDER_HREF: Record<string, string> = { Nam: "/nam", "Nữ": "/nu", "Trẻ em": "/tre-em" };

const CategoryPage = async ({ params }: { params: { categoryName: string } }) => {
  const categories = await getShopCategories();
  const category = categories.find((c) => c.slug === params.categoryName);
  if (!category) notFound();

  return (
    <ProductListing
      key={category.slug}
      title={category.name}
      products={await getShopProducts({ categorySlug: category.slug })}
      categories={categories.filter((c) => c.genderName === category.genderName && c.id !== category.id)}
      breadcrumb={[
        { label: category.genderName, href: GENDER_HREF[category.genderName] },
        { label: category.name },
      ]}
    />
  );
};

export default CategoryPage;
