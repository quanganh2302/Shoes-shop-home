"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import AuthField from "@/components/account/auth-field";
import { errorMessage } from "@/components/checkout/error-message";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { api } from "@/lib/http";

const schema = z
  .object({
    name: z.string().trim().min(2, "Vui lòng nhập họ tên").max(80, "Họ tên tối đa 80 ký tự"),
    email: z.string().trim().email("Email không hợp lệ").max(120, "Email tối đa 120 ký tự"),
    password: z.string().min(8, "Mật khẩu cần ít nhất 8 ký tự").max(72, "Mật khẩu tối đa 72 ký tự"),
    confirm: z.string().min(1, "Vui lòng nhập lại mật khẩu"),
  })
  .refine((v) => v.password === v.confirm, { path: ["confirm"], message: "Mật khẩu nhập lại không khớp" });
type Values = z.infer<typeof schema>;

const RegisterForm = () => {
  const router = useRouter();
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const form = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { name: "", email: "", password: "", confirm: "" } });

  const onSubmit = async ({ name, email, password }: Values) => {
    setError("");
    setSending(true);
    try {
      await api("/auth/register", { name, email, password });
      router.push("/account");
      router.refresh();
    } catch (e) {
      setError(errorMessage(e));
      setSending(false);
    }
  };

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-8">
          <AuthField control={form.control} name="name" label="Họ và tên" autoComplete="name" />
          <AuthField control={form.control} name="email" label="Email" type="email" autoComplete="email" />
          <AuthField control={form.control} name="password" label="Mật khẩu (ít nhất 8 ký tự)" type="password" autoComplete="new-password" />
          <AuthField control={form.control} name="confirm" label="Nhập lại mật khẩu" type="password" autoComplete="new-password" />
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <Button type="submit" disabled={sending} className="h-12 w-full uppercase disabled:opacity-60">
            {sending ? "Đang tạo tài khoản…" : "Đăng ký"}
          </Button>
        </form>
      </Form>
      <p className="mt-4 text-center text-gray">
        Đã có tài khoản?{" "}
        <Link href="/login" className="font-semibold underline underline-offset-4 hover:text-primary">
          Đăng nhập
        </Link>
      </p>
    </>
  );
};

export default RegisterForm;
