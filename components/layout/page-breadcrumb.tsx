import { Fragment } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export interface Crumb {
  label: string;
  href?: string;
}

/** "Trang chủ" luôn đứng đầu; mục cuối không có href là trang đang xem. */
const PageBreadcrumb = ({ items }: { items: Crumb[] }) => (
  <Breadcrumb>
    <BreadcrumbList className="font-futura text-base">
      {[{ label: "Trang chủ", href: "/" }, ...items].map((item, index) => (
        <Fragment key={item.label}>
          {index > 0 && <BreadcrumbSeparator />}
          <BreadcrumbItem>
            {item.href ? (
              <BreadcrumbLink href={item.href}>{item.label}</BreadcrumbLink>
            ) : (
              <BreadcrumbPage>{item.label}</BreadcrumbPage>
            )}
          </BreadcrumbItem>
        </Fragment>
      ))}
    </BreadcrumbList>
  </Breadcrumb>
);

export default PageBreadcrumb;
