import ProductListing from "@/components/listing/product-listing";
import { getShopProducts } from "@/lib/shop";

export const dynamic = "force-dynamic";
export const metadata = { title: "Tìm kiếm | Wonders Shop" };

const Page = async ({ searchParams }: { searchParams: { q?: string | string[] } }) => {
  const q = [searchParams.q].flat()[0]?.trim().slice(0, 80) ?? "";

  return (
    <ProductListing
      key={q}
      title={q ? `Kết quả cho “${q}”` : "Tìm kiếm"}
      products={await getShopProducts({ search: q })}
      breadcrumb={[{ label: "Tìm kiếm" }]}
    />
  );
};

export default Page;
