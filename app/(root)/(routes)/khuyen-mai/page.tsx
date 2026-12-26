import ProductListing from "@/components/listing/product-listing";
import { getShopProducts } from "@/lib/shop";

export const dynamic = "force-dynamic";
export const metadata = { title: "Khuyến mãi | Wonders Shop" };

const Page = async () => (
  <ProductListing title="Khuyến mãi" products={await getShopProducts({ onSale: true })} breadcrumb={[{ label: "Khuyến mãi" }]} />
);

export default Page;
