"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { errorMessage } from "@/components/checkout/error-message";
import OrderView from "@/components/checkout/order-view";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/http";
import { ShopOrder } from "@/lib/shop-types";

const schema = z.object({
  code: z.string().trim().min(1, "Vui lòng nhập mã đơn hàng"),
  phone: z.string().trim().regex(/^0\d{9}$/, "Số điện thoại gồm 10 số, bắt đầu bằng 0"),
});
type Values = z.infer<typeof schema>;

const fields = [
  { name: "code", label: "Mã đơn hàng", type: "text", autoComplete: "off" },
  { name: "phone", label: "Số điện thoại đặt hàng", type: "tel", autoComplete: "tel" },
] as const;

const OrderLookup = () => {
  const [order, setOrder] = useState<ShopOrder | null>(null);
  const [error, setError] = useState("");
  const form = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { code: "", phone: "" } });

  const onSubmit = async (values: Values) => {
    setError("");
    setOrder(null);
    try {
      setOrder(await api<ShopOrder>("/shop/orders/lookup", values));
    } catch (e) {
      setError(errorMessage(e));
    }
  };

  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="mx-auto max-w-md space-y-4">
          {fields.map((f) => (
            <FormField
              key={f.name}
              control={form.control}
              name={f.name}
              render={({ field }) => (
                <FormItem className="space-y-1.5">
                  <FormLabel>{f.label}</FormLabel>
                  <FormControl>
                    <Input type={f.type} autoComplete={f.autoComplete} className="border-borderLine focus-visible:border-primary" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <Button type="submit" disabled={form.formState.isSubmitting} className="h-12 w-full uppercase disabled:opacity-60">
            {form.formState.isSubmitting ? "Đang tra cứu…" : "Tra cứu"}
          </Button>
        </form>
      </Form>
      {order && (
        <section aria-live="polite" className="space-y-6">
          <h2 className="text-center text-2xl font-bold">Đơn hàng {order.code}</h2>
          <OrderView order={order} />
        </section>
      )}
    </div>
  );
};

export default OrderLookup;
