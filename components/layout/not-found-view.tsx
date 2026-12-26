import Link from "next/link";
import styles from "@/app/main.module.scss";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NotFoundView = () => (
  <div className="container flex flex-col items-center justify-center text-center py-24">
    <p className={cn("font-futura font-bold text-[96px] leading-none bg-clip-text text-transparent", styles.gradient1)}>404</p>
    <h1 className="font-futura text-2xl font-semibold mt-4">Không tìm thấy trang</h1>
    <p className="font-futura text-gray mt-2">Trang bạn tìm có thể đã đổi địa chỉ hoặc không còn nữa.</p>
    <div className="flex flex-wrap justify-center gap-3 mt-8">
      <Button asChild size="lg">
        <Link href="/">Về trang chủ</Link>
      </Button>
      <Button asChild size="lg" variant="outline">
        <Link href="/tat-ca">Xem tất cả sản phẩm</Link>
      </Button>
    </div>
  </div>
);

export default NotFoundView;
