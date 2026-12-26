import ProductListing from "@/components/listing/product-listing";
import { getShopProducts } from "@/lib/shop";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Hàng mới về | Wonders Shop",
  description: "Những mẫu giày mới nhất tại Wonders.",
  path: "/hang-moi",
});

const Page = async () => (
  <ProductListing title="Hàng mới về" products={await getShopProducts({ take: 12 })} breadcrumb={[{ label: "Hàng mới về" }]} />
);

export default Page;
