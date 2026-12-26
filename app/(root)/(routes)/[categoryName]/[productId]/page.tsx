import { Fragment, cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { breadcrumbLd, pageMetadata, productLd } from "@/lib/seo";
import { getShopProduct, getShopProducts } from "@/lib/shop";
import JsonLd from "@/components/layout/json-ld";
import ProductDetail from "@/components/product/product-detail";
import UMayLike from "@/components/sections/u-may-like";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export const dynamic = "force-dynamic";

interface Props {
  params: { categoryName: string; productId: string };
}

const loadProduct = cache(getShopProduct);

const GENDER_HREF: Record<string, string> = { Nam: "/nam", Nữ: "/nu", "Trẻ em": "/tre-em" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await loadProduct(params.productId);
  if (!product) return { title: "Không tìm thấy sản phẩm | Wonders" };
  return pageMetadata({
    title: `${product.name} - ${product.color.name} | Wonders`,
    description: product.description,
    path: product.href,
    image: product.avatarURL,
  });
}

export default async function ProductPage({ params }: Props) {
  const product = await loadProduct(params.productId);
  if (!product) notFound();

  // Mỗi mẫu khác chỉ lấy một màu.
  const sameGender = await getShopProducts({ gender: product.gender });
  const others = new Map(
    sameGender
      .filter((p) => p.id !== product.id && (!product.modelCode || p.modelCode !== product.modelCode))
      .map((p) => [p.modelCode ?? p.id, p])
  );

  const crumbs = [
    { label: "Trang chủ", href: "/" },
    { label: product.gender, href: GENDER_HREF[product.gender] ?? "/tat-ca" },
    { label: product.category.name, href: `/${product.category.slug}` },
  ];

  return (
    <div>
      <JsonLd data={productLd(product)} />
      <JsonLd data={breadcrumbLd([...crumbs, { label: product.name }])} />
      <Breadcrumb className="xl:container mb-4 px-3 pt-6">
        <BreadcrumbList>
          {crumbs.map((crumb) => (
            <Fragment key={crumb.href}>
              <BreadcrumbItem>
                <BreadcrumbLink href={crumb.href}>{crumb.label}</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </Fragment>
          ))}
          <BreadcrumbItem>
            <BreadcrumbPage>{product.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ProductDetail key={product.id} product={product}>
        <UMayLike className="my-12 sm:my-20" products={Array.from(others.values()).slice(0, 8)} />
      </ProductDetail>
    </div>
  );
}
