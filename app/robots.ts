import type { MetadataRoute } from "next";
import { assetUrl } from "@/lib/format";
import { absoluteUrl } from "@/lib/seo";

const PRIVATE = ["/dashboard", "/admin", "/api/", "/cart", "/checkout", "/wishlist", "/account", "/order", "/login", "/sign-up"];

// Google chỉ đọc robots.txt ở gốc tên miền: file này có tác dụng khi shop chạy ở tên miền riêng.
// Khi chạy dưới /demo/shoes, thẻ meta robots (SEO_INDEX, NO_INDEX) mới là thứ chặn index.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: assetUrl("/"), disallow: PRIVATE.map(assetUrl) },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
