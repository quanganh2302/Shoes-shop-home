import type { Metadata } from "next";
import CartView from "@/components/checkout/cart-page";
import { NO_INDEX } from "@/lib/seo";

export const metadata: Metadata = { title: "Giỏ hàng | Wonders Shop", robots: NO_INDEX };

export default function CartPage() {
  return (
    <main className="container my-8 min-h-[50vh] sm:my-12">
      <h1 className="mb-8 text-3xl font-bold">Giỏ hàng</h1>
      <CartView />
    </main>
  );
}
