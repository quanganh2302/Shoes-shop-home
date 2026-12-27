import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/features/blog-posts";
import { absoluteUrl } from "@/lib/seo";
import { getShopProducts } from "@/lib/shop";

export const dynamic = "force-dynamic";

const PAGES = ["/", "/nam", "/nu", "/tre-em", "/phu-kien", "/tat-ca", "/hang-moi", "/khuyen-mai", "/blogs", "/about-us"];

// getShopProducts đã bỏ sản phẩm bị ẩn; danh mục chưa có sản phẩm cũng không đưa vào.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getShopProducts();
  const paths = [
    ...PAGES,
    ...products.map((p) => `/${p.category.slug}`),
    ...products.map((p) => p.href),
    ...BLOG_POSTS.map((post) => `/blogs/${post.slug}`),
  ];
  return Array.from(new Set(paths)).map((path) => ({ url: absoluteUrl(path) }));
}
