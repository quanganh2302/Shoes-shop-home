import type { Metadata } from "next";
import WishlistView from "@/components/account/wishlist-view";

export const metadata: Metadata = { title: "Yêu thích | Wonders Shop" };

export default function WishlistPage() {
  return (
    <main className="container my-8 min-h-[50vh] sm:my-12">
      <h1 className="mb-8 text-3xl font-bold">Sản phẩm yêu thích</h1>
      <WishlistView />
    </main>
  );
}
