// URL tuyệt đối, thẻ meta và dữ liệu có cấu trúc (schema.org) cho trang bán hàng.
import type { Metadata } from "next";
import { assetUrl } from "@/lib/format";
import type { ShopProduct } from "@/lib/shop-types";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.kat-solutions.net";

/** "/nam" -> "https://www.kat-solutions.net/demo/shoes/nam". Ảnh Cloudinary giữ nguyên. */
export const absoluteUrl = (path: string) =>
  path.startsWith("/") ? `${SITE_URL}${assetUrl(path)}`.replace(/\/$/, "") : path;

export const NO_INDEX = { index: false, follow: false };

interface PageSeo {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}

export const pageMetadata = ({ title, description, path, image = "/images/site/hero.webp", type = "website" }: PageSeo): Metadata => ({
  title,
  description,
  alternates: { canonical: absoluteUrl(path) },
  openGraph: {
    title,
    description,
    type,
    url: absoluteUrl(path),
    siteName: "Wonders",
    locale: "vi_VN",
    images: [absoluteUrl(image)],
  },
});

export const productLd = (product: ShopProduct) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: `${product.name} - ${product.color.name}`,
  description: product.description,
  sku: product.sku,
  color: product.color.name,
  brand: { "@type": "Brand", name: product.brand },
  image: Array.from(new Set([product.avatarURL, ...product.images])).map(absoluteUrl),
  offers: {
    "@type": "Offer",
    url: absoluteUrl(product.href),
    price: product.finalPrice,
    priceCurrency: "VND",
    availability: `https://schema.org/${product.inStock ? "InStock" : "OutOfStock"}`,
    itemCondition: "https://schema.org/NewCondition",
  },
});

export const breadcrumbLd = (items: { label: string; href?: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.label,
    item: item.href && absoluteUrl(item.href),
  })),
});
