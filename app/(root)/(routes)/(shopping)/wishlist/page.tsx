import type { Metadata } from "next";
import WishlistView from "@/components/account/wishlist-view";
import { NO_INDEX } from "@/lib/seo";

export const metadata: Metadata = { title: "Yêu thích | Wonders Shop", robots: NO_INDEX };

export default function WishlistPage() {
  return (
    <main className="container my-8 min-h-[50vh] sm:my-12">
      <h1 className="mb-8 text-3xl font-bold">Sản phẩm yêu thích</h1>
      <WishlistView />
    </main>
  );
}
