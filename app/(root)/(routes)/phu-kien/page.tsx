import GenderPage from "@/components/listing/gender-page";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Phụ kiện | Wonders Shop",
  description: "Tất, túi, balo, bình nước và đồ chăm sóc giày tại Wonders.",
  path: "/phu-kien",
});

const Page = () => <GenderPage gender="Phụ kiện" />;

export default Page;
