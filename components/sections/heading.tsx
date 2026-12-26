import { unstable_noStore as noStore } from "next/cache";
import HeaderClient from "@/components/layout/header-client";
import { getShopCategories } from "@/lib/shop";

const Heading = async () => {
  noStore();
  return <HeaderClient categories={await getShopCategories().catch(() => [])} />;
};

export default Heading;
