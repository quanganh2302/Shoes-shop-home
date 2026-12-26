import type { Metadata } from "next";
import AuthShell from "@/components/account/auth-shell";
import LoginForm from "@/components/account/login-form";

export const metadata: Metadata = { title: "Đăng nhập | Wonders Shop" };

export default function LoginPage() {
  return (
    <AuthShell title="Đăng nhập">
      <LoginForm />
    </AuthShell>
  );
}
