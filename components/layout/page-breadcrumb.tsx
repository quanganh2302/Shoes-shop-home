import { Fragment } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import JsonLd from "@/components/layout/json-ld";
import { breadcrumbLd } from "@/lib/seo";

export interface Crumb {
  label: string;
  href?: string;
}

/** "Trang chủ" luôn đứng đầu; mục cuối không có href là trang đang xem. */
const PageBreadcrumb = ({ items }: { items: Crumb[] }) => {
  const crumbs: Crumb[] = [{ label: "Trang chủ", href: "/" }, ...items];
  return (
    <Breadcrumb>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <BreadcrumbList className="font-futura text-base">
        {crumbs.map((item, index) => (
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
};

export default PageBreadcrumb;
