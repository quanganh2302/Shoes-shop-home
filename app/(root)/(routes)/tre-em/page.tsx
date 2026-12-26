import GenderPage from "@/components/listing/gender-page";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Giày Trẻ em | Wonders Shop",
  description: "Giày trẻ em tại Wonders, lọc theo size, màu và khoảng giá.",
  path: "/tre-em",
});

const Page = () => <GenderPage gender="Trẻ em" />;

export default Page;
