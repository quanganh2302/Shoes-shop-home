import type { Metadata } from "next";
import CartView from "@/components/checkout/cart-page";

export const metadata: Metadata = { title: "Giỏ hàng | Wonders Shop" };

export default function CartPage() {
  return (
    <main className="container my-8 min-h-[50vh] sm:my-12">
      <h1 className="mb-8 text-3xl font-bold">Giỏ hàng</h1>
      <CartView />
    </main>
  );
}
