import { unstable_noStore as noStore } from "next/cache";
import HeaderClient from "@/components/layout/header-client";
import { getTopDiscount } from "@/lib/home";
import { getShopCategories } from "@/lib/shop";

const Heading = async () => {
  noStore();
  const [categories, topDiscount] = await Promise.all([
    getShopCategories().catch(() => []),
    getTopDiscount().catch(() => 0),
  ]);
  return <HeaderClient categories={categories} topDiscount={topDiscount} />;
};

export default Heading;
