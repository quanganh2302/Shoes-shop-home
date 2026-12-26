import type { Metadata } from "next";
import AuthShell from "@/components/account/auth-shell";
import RegisterForm from "@/components/account/register-form";

export const metadata: Metadata = { title: "Đăng ký | Wonders Shop" };

export default function SignUpPage() {
  return (
    <AuthShell title="Đăng ký tài khoản">
      <RegisterForm />
    </AuthShell>
  );
}
