import ProductListing from "@/components/listing/product-listing";
import SaleBanner from "@/components/listing/sale-banner";
import { getShopProducts } from "@/lib/shop";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Khuyến mãi | Wonders Shop",
  description: "Các mẫu giày đang giảm giá tại Wonders.",
  path: "/khuyen-mai",
});

const Page = async () => {
  const products = await getShopProducts({ onSale: true });
  return (
    <>
      <SaleBanner products={products} />
      <ProductListing title="Khuyến mãi" products={products} breadcrumb={[{ label: "Khuyến mãi" }]} />
    </>
  );
};

export default Page;
