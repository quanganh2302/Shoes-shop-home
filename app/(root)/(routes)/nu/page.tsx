import GenderPage from "@/components/listing/gender-page";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Giày Nữ | Wonders Shop",
  description: "Giày thể thao và sneaker nữ tại Wonders, lọc theo size, màu và khoảng giá.",
  path: "/nu",
});

const Page = () => <GenderPage gender="Nữ" />;

export default Page;
