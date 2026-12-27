"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import AddressFields from "@/components/checkout/address-fields";
import { CouponBox, useCoupon } from "@/components/checkout/coupon-box";
import { errorMessage } from "@/components/checkout/error-message";
import { Totals } from "@/components/checkout/totals";
import { useRefreshCart } from "@/components/checkout/use-refresh-cart";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { assetUrl, formatVnd } from "@/lib/format";
import { api } from "@/lib/http";
import { PAYMENT_LABEL, shippingFor, variantLabel } from "@/lib/shop-types";
import { cartSubtotal, useCart, useHydrated } from "@/store/cart";

// Cùng quy tắc với orderInput ở server (lib/orders.ts chỉ dùng được ở server).
const schema = z.object({
  customerName: z.string().trim().min(2, "Vui lòng nhập họ tên").max(80, "Họ tên tối đa 80 ký tự"),
  phone: z.string().trim().regex(/^0\d{9}$/, "Số điện thoại gồm 10 số, bắt đầu bằng 0"),
  email: z.union([z.literal(""), z.string().trim().email("Email không hợp lệ").max(120, "Email tối đa 120 ký tự")]),
  province: z.string().trim().min(1, "Vui lòng chọn tỉnh, thành phố").max(60),
  ward: z.string().trim().min(1, "Vui lòng chọn phường, xã").max(60),
  street: z.string().trim().min(3, "Vui lòng nhập số nhà, tên đường").max(170, "Tối đa 170 ký tự"),
  note: z.string().trim().max(500, "Ghi chú tối đa 500 ký tự"),
  paymentMethod: z.enum(["COD", "BANK"]),
});
type Values = z.infer<typeof schema>;
export type CheckoutValues = Values;

const paymentHint: Record<Values["paymentMethod"], string> = {
  COD: "Thanh toán bằng tiền mặt khi nhận được hàng.",
  BANK: "Mã QR mô phỏng hiện sau khi đặt hàng.",
};

const fields = [
  { name: "customerName", label: "Họ và tên", type: "text", autoComplete: "name", wide: false },
  { name: "phone", label: "Số điện thoại", type: "tel", autoComplete: "tel", wide: false },
  { name: "email", label: "Email (không bắt buộc)", type: "email", autoComplete: "email", wide: true },
] as const;

const CheckoutForm = () => {
  const router = useRouter();
  const hydrated = useHydrated();
  const lines = useCart((s) => s.lines);
  const clear = useCart((s) => s.clear);
  const { notice, refresh } = useRefreshCart();
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const locked = useRef(false);
  // Dùng ref để lần vẽ ngay sau clear() không hiện "giỏ trống".
  const placed = useRef(false);

  const subtotal = cartSubtotal(lines);
  const coupon = useCoupon(hydrated ? subtotal : 0);

  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { customerName: "", phone: "", email: "", province: "", ward: "", street: "", note: "", paymentMethod: "COD" },
  });
  const { getValues, setValue } = form;

  useEffect(() => {
    api<{ name: string; email: string } | null>("/auth/me")
      .then((me) => {
        if (!me) return;
        if (!getValues("customerName")) setValue("customerName", me.name);
        if (!getValues("email")) setValue("email", me.email);
      })
      .catch(() => {});
  }, [getValues, setValue]);

  const onSubmit = async (values: Values) => {
    if (locked.current) return;
    locked.current = true;
    setSending(true);
    setError("");
    try {
      const { province, ward, street, ...rest } = values;
      const { code } = await api<{ code: string }>("/shop/orders", {
        ...rest,
        address: [street, ward, province].join(", "),
        couponCode: coupon.discount > 0 ? coupon.code : undefined,
        items: useCart.getState().lines.map(({ productId, size, quantity }) => ({ productId, size, quantity })),
      });
      placed.current = true;
      clear();
      router.replace(`/order/${code}`);
    } catch (e) {
      setError(errorMessage(e));
      coupon.recheck();
      await refresh();
      locked.current = false;
      setSending(false);
    }
  };

  const errorBox = error && (
    <p role="alert" className="rounded-md border border-destructive p-3 text-sm text-destructive">
      {error}
    </p>
  );

  if (placed.current) return <p role="status" className="py-16 text-center">Đặt hàng thành công, đang mở đơn hàng…</p>;
  if (!hydrated) return <p className="py-16 text-center text-gray">Đang tải giỏ hàng…</p>;
  if (!lines.length) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        {errorBox}
        <p>Giỏ hàng của bạn đang trống.</p>
        <Button asChild>
          <Link href="/">Tiếp tục mua sắm</Link>
        </Button>
      </div>
    );
  }

  const shippingFee = shippingFor(subtotal);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="text-xl font-bold">Thông tin nhận hàng</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {fields.map((f) => (
                <FormField
                  key={f.name}
                  control={form.control}
                  name={f.name}
                  render={({ field }) => (
                    <FormItem className={`space-y-1.5 ${f.wide ? "sm:col-span-2" : ""}`}>
                      <FormLabel>{f.label}</FormLabel>
                      <FormControl>
                        <Input type={f.type} autoComplete={f.autoComplete} className="border-borderLine focus-visible:border-primary" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}
              <AddressFields form={form} />
              <FormField
                control={form.control}
                name="note"
                render={({ field }) => (
                  <FormItem className="space-y-1.5 sm:col-span-2">
                    <FormLabel>Ghi chú (không bắt buộc)</FormLabel>
                    <FormControl>
                      <textarea rows={3} className="w-full rounded-md border border-borderLine bg-bgInput px-3 py-2 text-sm focus-visible:border-primary focus-visible:outline-none" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </section>
          <fieldset className="space-y-3">
            <legend className="mb-3 text-xl font-bold">Phương thức thanh toán</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {schema.shape.paymentMethod.options.map((method) => (
                <label key={method} className="flex cursor-pointer gap-3 rounded-lg border border-borderLine p-4 has-[:checked]:border-primary has-[:checked]:bg-primary-primary50">
                  <input type="radio" value={method} className="mt-1 accent-[#40306e]" {...form.register("paymentMethod")} />
                  <span>
                    <span className="block font-semibold">{PAYMENT_LABEL[method]}</span>
                    <span className="block text-sm text-gray">{paymentHint[method]}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <aside className="space-y-4 rounded-lg p-5 shadow-cardShadow">
          <h2 className="text-xl font-bold">Đơn hàng của bạn</h2>
          {notice && (
            <p role="status" className="rounded-md bg-primary-primary50 p-3 text-sm">
              {notice}
            </p>
          )}
          <ul>
            {lines.map((line) => (
              <li key={`${line.productId}-${line.size}`} className="flex gap-3 border-b border-borderLine py-3 text-sm">
                <img src={assetUrl(line.image)} alt="" className="h-20 w-16 shrink-0 rounded-sm object-cover" />
                <div className="min-w-0 grow">
                  <p className="font-semibold">{line.name}</p>
                  <p className="text-gray">
                    {variantLabel(line.colorName, line.size)} · SL {line.quantity}
                  </p>
                </div>
                <p className="shrink-0">{formatVnd(line.finalPrice * line.quantity)}</p>
              </li>
            ))}
          </ul>
          <CouponBox coupon={coupon} subtotal={subtotal} />
          <Totals subtotal={subtotal} shippingFee={shippingFee} discount={coupon.discount} total={subtotal + shippingFee - coupon.discount} />
          {errorBox}
          <Button type="submit" disabled={sending || coupon.pending} className="h-12 w-full uppercase disabled:opacity-60">
            {sending ? "Đang đặt hàng…" : "Đặt hàng"}
          </Button>
          <Link href="/cart" className="block text-center text-sm underline underline-offset-4 hover:text-primary">
            Quay lại giỏ hàng
          </Link>
        </aside>
      </form>
    </Form>
  );
};

export default CheckoutForm;
