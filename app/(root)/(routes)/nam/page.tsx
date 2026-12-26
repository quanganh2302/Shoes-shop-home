import GenderPage from "@/components/listing/gender-page";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Giày Nam | Wonders Shop",
  description: "Giày thể thao và sneaker nam tại Wonders, lọc theo size, màu và khoảng giá.",
  path: "/nam",
});

const Page = () => <GenderPage gender="Nam" />;

export default Page;
