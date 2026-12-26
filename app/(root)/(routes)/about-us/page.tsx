import Link from "next/link";
import { Eye, Headset, Target } from "lucide-react";
import styles from "@/app/main.module.scss";
import PageBreadcrumb from "@/components/layout/page-breadcrumb";
import { Button } from "@/components/ui/button";
import { assetUrl } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Giới thiệu | Wonders Shop",
  description: "Wonders chọn lọc giày chạy bộ, sneaker và giày dã ngoại cho nam, nữ và trẻ em.",
  path: "/about-us",
});

const VALUES = [
  { icon: Eye, title: "Tầm nhìn", text: "Để ai cũng tìm được một đôi giày vừa chân, vừa túi tiền và hợp với cách sống của mình." },
  { icon: Target, title: "Sứ mệnh", text: "Chọn lọc những mẫu giày dễ mang, bền và trình bày thông tin rõ ràng để bạn yên tâm khi mua." },
  { icon: Headset, title: "Đồng hành", text: "Gợi ý size, cách bảo quản và cách phối đồ trong mục Tin tức." },
];

const AboutUsPage = () => (
  <div className="pb-4">
    <div className="container py-4">
      <PageBreadcrumb items={[{ label: "Giới thiệu" }]} />
      <div className="flex flex-col sm:flex-row gap-4 mt-6">
        <h1 className="sm:w-1/2 font-futura font-semibold md:text-[40px] text-[32px]">Chúng tôi là Wonders</h1>
        <p className="sm:w-1/2 font-futura text-base">
          Wonders là một cửa hàng giày hư cấu, được dựng lên để giới thiệu trải nghiệm mua sắm trực tuyến. Mọi sản phẩm,
          câu chuyện và đơn hàng ở đây chỉ nhằm mục đích minh hoạ.
        </p>
      </div>
    </div>

    <div className={cn("container grid sm:grid-cols-2 gap-4", styles.layoutMargin)}>
      {["about-1", "about-2"].map((name) => (
        <img
          key={name}
          src={assetUrl(`/images/site/${name}.webp`)}
          alt="Không gian cửa hàng Wonders"
          className="object-cover w-full h-[360px] sm:h-[520px] bg-primary-primary50"
        />
      ))}
    </div>

    <div className={cn("container flex flex-col sm:flex-row items-center gap-8 xl:gap-16", styles.layoutMargin)}>
      <img
        src={assetUrl("/images/site/about-3.webp")}
        alt="Giày được trưng bày tại Wonders"
        className="sm:w-1/2 w-full h-[360px] sm:h-[480px] object-cover bg-primary-primary50"
      />
      <div className="sm:w-1/2">
        <h2 className="font-futura text-4xl font-bold text-primary">Câu chuyện của chúng tôi</h2>
        <p className="font-futura text-base leading-7 mt-4">
          Một đôi giày tốt không cần cầu kỳ: đi cả ngày vẫn êm, dễ lau chùi và hợp với nhiều bộ đồ. Wonders gom những mẫu
          giày chạy bộ, sneaker và giày dã ngoại theo đúng tinh thần đó, cho cả nam, nữ và trẻ em.
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link href="/tat-ca">Khám phá sản phẩm</Link>
        </Button>
      </div>
    </div>

    <div className={cn("bg-primary-primary50 py-14", styles.layoutMargin)}>
      <div className="container grid md:grid-cols-3 gap-10">
        {VALUES.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex flex-col items-center text-center gap-4">
            <div className="w-[100px] h-[100px] rounded-full bg-white shadow-cardShadow flex items-center justify-center">
              <Icon className="stroke-1 w-10 h-10 stroke-primary" />
            </div>
            <h3 className="font-futura text-2xl font-bold">{title}</h3>
            <p className="font-futura text-base max-w-[320px]">{text}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default AboutUsPage;
