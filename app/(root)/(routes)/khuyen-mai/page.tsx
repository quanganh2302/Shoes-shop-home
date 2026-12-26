import ProductListing from "@/components/listing/product-listing";
import { getShopProducts } from "@/lib/shop";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Khuyến mãi | Wonders Shop",
  description: "Các mẫu giày đang giảm giá tại Wonders.",
  path: "/khuyen-mai",
});

const Page = async () => (
  <ProductListing title="Khuyến mãi" products={await getShopProducts({ onSale: true })} breadcrumb={[{ label: "Khuyến mãi" }]} />
);

export default Page;
