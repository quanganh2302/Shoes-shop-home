import type { Metadata } from "next";
import AuthShell from "@/components/account/auth-shell";
import RegisterForm from "@/components/account/register-form";
import { NO_INDEX } from "@/lib/seo";

export const metadata: Metadata = { title: "Đăng ký | Wonders Shop", robots: NO_INDEX };

export default function SignUpPage() {
  return (
    <AuthShell title="Đăng ký tài khoản">
      <RegisterForm />
    </AuthShell>
  );
}
