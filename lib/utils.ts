import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export const formatterPrice = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
});

export function createNumberFormatter(maximumSignificantDigits: number) {
  return new Intl.NumberFormat("en-US", { maximumSignificantDigits });
}
