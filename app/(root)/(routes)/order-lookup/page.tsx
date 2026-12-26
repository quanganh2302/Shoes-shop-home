import type { Metadata } from "next";
import OrderLookup from "@/components/checkout/order-lookup";
import { NO_INDEX } from "@/lib/seo";

export const metadata: Metadata = { title: "Tra cứu đơn hàng | Wonders Shop", robots: NO_INDEX };

export default function OrderLookupPage() {
  return (
    <main className="container my-8 min-h-[50vh] sm:my-12">
      <h1 className="mb-8 text-center text-3xl font-bold">Tra cứu đơn hàng</h1>
      <OrderLookup />
    </main>
  );
}
