import ProductListing from "@/components/listing/product-listing";
import { getShopProducts } from "@/lib/shop";

export const dynamic = "force-dynamic";
export const metadata = { title: "Hàng mới về | Wonders Shop" };

const Page = async () => (
  <ProductListing title="Hàng mới về" products={await getShopProducts({ take: 12 })} breadcrumb={[{ label: "Hàng mới về" }]} />
);

export default Page;
