import { getShopCategories, getShopProducts, oneColorEach } from "@/lib/shop";
import GenderHero from "./gender-hero";
import ProductListing from "./product-listing";

const GENDERS = {
  Nam: {
    title: "Giày Nam",
    slogan: "Sải bước vững vàng",
    text: "Từ đường chạy buổi sáng đến chuyến đi cuối tuần.",
    image: "/images/site/gender-nam.webp",
  },
  "Nữ": {
    title: "Giày Nữ",
    slogan: "Nhẹ tênh cả ngày",
    text: "Dáng thanh, đệm êm, dễ phối với mọi bộ đồ.",
    image: "/images/site/gender-nu.webp",
  },
  "Trẻ em": {
    title: "Giày Trẻ em",
    slogan: "Chạy nhảy thoả thích",
    text: "Đế mềm, dễ xỏ, bền bỉ cho những ngày đến trường.",
    image: "/images/site/gender-tre-em.webp",
  },
  "Phụ kiện": {
    title: "Phụ kiện",
    slogan: "Trọn bộ cho đôi giày",
    text: "Tất, túi, bình nước và đồ chăm sóc giày.",
    image: "/images/site/gender-phu-kien.webp",
  },
} as const;

const GenderPage = async ({ gender }: { gender: keyof typeof GENDERS }) => {
  const [products, categories] = await Promise.all([getShopProducts({ gender }), getShopCategories()]);
  const { title, ...hero } = GENDERS[gender];

  return (
    <>
      <GenderHero
        {...hero}
        bestSellers={oneColorEach(products.filter((p) => p.inStock && p.sold > 0)).sort((a, b) => b.sold - a.sold).slice(0, 3)}
      />
      <ProductListing
        key={gender}
        title={title}
        products={products}
        categories={categories.filter((c) => c.genderName === gender)}
        breadcrumb={[{ label: gender }]}
      />
    </>
  );
};

export default GenderPage;
