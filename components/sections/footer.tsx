import Link from "next/link";
import NewsletterForm from "@/components/layout/newsletter-form";
import { cn } from "@/lib/utils";

const COLUMNS = [
  {
    title: "Mua sắm",
    links: [
      ["Hàng mới về", "/hang-moi"], ["Giày nam", "/nam"], ["Giày nữ", "/nu"], ["Giày trẻ em", "/tre-em"], ["Phụ kiện", "/phu-kien"],
      ["Khuyến mãi", "/khuyen-mai"], ["Tất cả sản phẩm", "/tat-ca"],
    ],
  },
  {
    title: "Hỗ trợ khách hàng",
    links: [["Tra cứu đơn hàng", "/order-lookup"], ["Tài khoản", "/account"], ["Yêu thích", "/wishlist"], ["Giỏ hàng", "/cart"]],
  },
  { title: "Wonders", links: [["Giới thiệu", "/about-us"], ["Tin tức", "/blogs"]] },
];

const Footer = ({ className }: { className?: string }) => (
  <footer className={cn("bg-black text-white/60", className)}>
    <div className="container py-14 grid gap-10 lg:grid-cols-[2fr_1fr_1fr_1fr] md:grid-cols-3">
      <div className="md:col-span-3 lg:col-span-1">
        <p className="font-logo text-4xl font-bold tracking-widest text-white">Wonders</p>
        <p className="font-futura font-semibold text-white mt-4">Đăng ký nhận tin</p>
        <p className="font-futura text-sm mt-1">Nhận thông tin về hàng mới và chương trình ưu đãi.</p>
        <NewsletterForm />
        <p className="font-futura text-sm mt-4">Cửa hàng minh hoạ: không có địa chỉ hay số điện thoại thật.</p>
      </div>
      {COLUMNS.map((column) => (
        <nav key={column.title} aria-label={column.title}>
          <h4 className="font-futura text-lg font-bold text-white mb-4">{column.title}</h4>
          <ul className="space-y-2">
            {column.links.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="font-futura text-sm hover:text-white">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      ))}
    </div>
  </footer>
);

export default Footer;
