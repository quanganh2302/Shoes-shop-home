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

const schema = z.object({
  email: z.string().trim().email("Email không hợp lệ"),
  password: z.string().min(1, "Vui lòng nhập mật khẩu").max(72, "Mật khẩu tối đa 72 ký tự"),
});
type Values = z.infer<typeof schema>;

const LoginForm = () => {
  const router = useRouter();
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const form = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { email: "", password: "" } });

  const onSubmit = async (values: Values) => {
    setError("");
    setSending(true);
    try {
      await api("/auth/login", values);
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
          <AuthField control={form.control} name="email" label="Email" type="email" autoComplete="email" />
          <AuthField control={form.control} name="password" label="Mật khẩu" type="password" autoComplete="current-password" />
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <Button type="submit" disabled={sending} className="h-12 w-full uppercase disabled:opacity-60">
            {sending ? "Đang đăng nhập…" : "Đăng nhập"}
          </Button>
        </form>
      </Form>
      <Button asChild variant="outline" className="mt-4 h-12 w-full border-primary uppercase hover:bg-primary hover:text-primary-foreground">
        <Link href="/sign-up">Đăng ký tài khoản</Link>
      </Button>
    </>
  );
};

export default LoginForm;
