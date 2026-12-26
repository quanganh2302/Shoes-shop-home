"use client";

import { useEffect, useState } from "react";
import { UseFormReturn } from "react-hook-form";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { assetUrl } from "@/lib/format";
import type { CheckoutValues } from "./checkout-form";

const box = "border-borderLine focus-visible:border-primary";

/** Tỉnh/thành, phường/xã (34 tỉnh thành, danh sách sau 1/7/2025) và số nhà. */
const AddressFields = ({ form }: { form: UseFormReturn<CheckoutValues> }) => {
  // null: đang tải; "failed": không tải được danh sách thì cho gõ tay
  const [places, setPlaces] = useState<Record<string, string[]> | null | "failed">(null);
  const province = form.watch("province");

  useEffect(() => {
    fetch(assetUrl("/data/wards.json"))
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setPlaces)
      .catch(() => setPlaces("failed"));
  }, []);

  const list = (name: "province" | "ward", label: string, options: string[], hint: string) => (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className="space-y-1.5">
          <FormLabel>{label}</FormLabel>
          <FormControl>
            {places === "failed" ? (
              <Input className={box} {...field} />
            ) : (
              <select
                {...field}
                onChange={(e) => {
                  field.onChange(e);
                  if (name === "province") form.setValue("ward", "");
                }}
                disabled={!options.length}
                className={`h-10 w-full rounded-md border bg-bgInput px-3 text-sm focus-visible:outline-none disabled:opacity-60 ${box}`}
              >
                <option value="" disabled>{hint}</option>
                {options.map((o) => <option key={o}>{o}</option>)}
              </select>
            )}
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );

  const data = places === "failed" || !places ? {} : places;
  return (
    <>
      {list("province", "Tỉnh, thành phố", Object.keys(data), places ? "Chọn tỉnh, thành phố" : "Đang tải…")}
      {list("ward", "Phường, xã", data[province] ?? [], province ? "Chọn phường, xã" : "Chọn tỉnh, thành phố trước")}
      <FormField
        control={form.control}
        name="street"
        render={({ field }) => (
          <FormItem className="space-y-1.5 sm:col-span-2">
            <FormLabel>Số nhà, tên đường</FormLabel>
            <FormControl>
              <Input autoComplete="address-line1" className={box} {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  );
};

export default AddressFields;
