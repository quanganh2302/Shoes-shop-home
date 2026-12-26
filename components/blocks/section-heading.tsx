import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface Props {
  title: string;
  href?: string;
  children?: React.ReactNode;
}

/** Tiêu đề khối bán hàng: chữ bên trái, "Xem tất cả" bên phải. */
const SectionHeading = ({ title, href, children }: Props) => (
  <div className="mb-5 flex flex-wrap items-center gap-x-6 gap-y-3 font-futura">
    <h2 className="text-2xl font-bold uppercase text-primary sm:text-3xl">{title}</h2>
    {children}
    {href && (
      <Link href={href} className="ml-auto flex items-center text-sm font-semibold underline-offset-4 hover:text-primary hover:underline sm:text-base">
        Xem tất cả <ChevronRight className="h-4 w-4" />
      </Link>
    )}
  </div>
);

export default SectionHeading;
