import { Fragment, cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { breadcrumbLd, pageMetadata, productLd } from "@/lib/seo";
import { getShopProduct, getShopProducts, modelOf, oneColorEach } from "@/lib/shop";
import JsonLd from "@/components/layout/json-ld";
import ProductDetail from "@/components/product/product-detail";
import { ProductColorsProvider } from "@/components/blocks/product-card/product-colors";
import ProductRow from "@/components/blocks/product-row";
import SectionHeading from "@/components/blocks/section-heading";
import Bundle from "@/components/product/bundle";
import Reviews from "@/components/product/reviews";
import RecentlyViewed from "@/components/sections/recently-viewed";
import { getReviews } from "@/lib/reviews";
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

  const [all, reviews] = await Promise.all([getShopProducts(), getReviews(product)]);
  // Mỗi mẫu khác lấy một màu: cùng giới tính trước, rồi tới bán chạy.
  const others = oneColorEach(all.filter((p) => p.inStock && modelOf(p) !== modelOf(product))).sort(
    (a, b) => Number(b.gender === product.gender) - Number(a.gender === product.gender) || b.sold - a.sold
  );
  const block = "mt-12 px-3 sm:mt-16 xl:container";

  const crumbs = [
    { label: "Trang chủ", href: "/" },
    { label: product.gender, href: GENDER_HREF[product.gender] ?? "/tat-ca" },
    { label: product.category.name, href: `/${product.category.slug}` },
  ];

  return (
    <ProductColorsProvider products={all}>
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
        {product.inStock && others[0] && <Bundle className={block} products={[product, others[0]]} />}
        <Reviews className={block} rating={product.rating} {...reviews} />
        {others.length > 0 && (
          <section className={block}>
            <SectionHeading title="Có thể bạn cũng thích" href="/tat-ca" />
            <ProductRow products={others.slice(0, 8)} />
          </section>
        )}
        <RecentlyViewed className={block} exclude={product.id} />
        <div className="h-12 sm:h-16" />
      </ProductDetail>
    </ProductColorsProvider>
  );
}
