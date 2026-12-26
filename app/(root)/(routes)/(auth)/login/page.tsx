import type { Metadata } from "next";
import AuthShell from "@/components/account/auth-shell";
import LoginForm from "@/components/account/login-form";
import { NO_INDEX } from "@/lib/seo";

export const metadata: Metadata = { title: "Đăng nhập | Wonders Shop", robots: NO_INDEX };

export default function LoginPage() {
  return (
    <AuthShell title="Đăng nhập">
      <LoginForm />
    </AuthShell>
  );
}
