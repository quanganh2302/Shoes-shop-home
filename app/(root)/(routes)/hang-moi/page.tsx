import ProductListing from "@/components/listing/product-listing";
import { getShopProducts } from "@/lib/shop";

export const dynamic = "force-dynamic";
export const metadata = { title: "Hàng mới | Wonders Shop" };

const Page = async () => (
  <ProductListing title="Hàng mới" products={await getShopProducts({ take: 12 })} breadcrumb={[{ label: "Hàng mới" }]} />
);

export default Page;
