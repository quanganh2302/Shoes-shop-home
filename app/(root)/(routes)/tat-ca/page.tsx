import ProductListing from "@/components/listing/product-listing";
import { getShopProducts } from "@/lib/shop";

export const dynamic = "force-dynamic";
export const metadata = { title: "Tất cả sản phẩm | Wonders Shop" };

const Page = async () => (
  <ProductListing title="Tất cả sản phẩm" products={await getShopProducts()} breadcrumb={[{ label: "Tất cả sản phẩm" }]} />
);

export default Page;
