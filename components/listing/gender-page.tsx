import { getShopCategories, getShopProducts } from "@/lib/shop";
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
} as const;

const GenderPage = async ({ gender }: { gender: keyof typeof GENDERS }) => {
  const [products, categories] = await Promise.all([getShopProducts({ gender }), getShopCategories()]);
  const { title, ...hero } = GENDERS[gender];

  return (
    <>
      <GenderHero title={title} products={products} {...hero} />
      <div id="san-pham" className="scroll-mt-20">
        <ProductListing
          key={gender}
          title={title}
          products={products}
          categories={categories.filter((c) => c.genderName === gender)}
          breadcrumb={[{ label: gender }]}
        />
      </div>
    </>
  );
};

export default GenderPage;
