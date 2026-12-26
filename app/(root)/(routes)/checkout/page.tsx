import type { Metadata } from "next";
import CheckoutForm from "@/components/checkout/checkout-form";
import { NO_INDEX } from "@/lib/seo";

export const metadata: Metadata = { title: "Thanh toán | Wonders Shop", robots: NO_INDEX };

export default function CheckoutPage() {
  return (
    <main className="container my-8 min-h-[50vh] sm:my-12">
      <h1 className="mb-8 text-3xl font-bold">Thanh toán</h1>
      <CheckoutForm />
    </main>
  );
}
