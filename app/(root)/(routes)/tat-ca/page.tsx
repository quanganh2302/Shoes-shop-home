import ProductListing from "@/components/listing/product-listing";
import { getShopProducts } from "@/lib/shop";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Tất cả sản phẩm | Wonders Shop",
  description: "Toàn bộ giày thể thao và sneaker cho nam, nữ và trẻ em tại Wonders.",
  path: "/tat-ca",
});

const Page = async () => (
  <ProductListing title="Tất cả sản phẩm" products={await getShopProducts()} breadcrumb={[{ label: "Tất cả sản phẩm" }]} />
);

export default Page;
