"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import axios from "@/admin/lib/axios";
import { errorText } from "@/admin/lib/error-text";
import { Button } from "@/admin/components/ui/button";

const input =
  "h-11 w-full rounded-lg border border-[#2c344f] bg-[#080a12] px-3 text-sm text-white placeholder:text-[#818ba9] focus:border-[#fdda0d] focus:outline-none";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim() || !password) return toast.error("Vui lòng nhập email và mật khẩu");
    setLoading(true);
    try {
      const { data } = await axios.post("/api/auth/login", { email: email.trim(), password });
      if (data.role !== "ADMIN") {
        await axios.post("/api/auth/logout");
        toast.error("Tài khoản này không có quyền quản trị");
        setLoading(false);
        return;
      }
      // Tải lại cả trang để middleware đọc cookie vừa đặt
      window.location.assign(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/dashboard`);
    } catch (error) {
      toast.error(errorText(error));
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-sm rounded-[10px] border border-[#2c344f] bg-[#10141f] p-8 text-[#d0d9fb]">
      <span className="block font-heading text-3xl font-bold tracking-tight text-white">
        Wonders<span className="text-[#fdda0d]">.</span>
      </span>
      <span className="mt-1 block text-xs text-[#a5afce]">by Kat Solutions</span>
      <h1 className="mt-6 text-lg font-bold text-white">Đăng nhập quản trị</h1>
      <form onSubmit={onSubmit} noValidate className="mt-5 space-y-4">
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <input id="email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} disabled={loading} className={input} placeholder="email@cuahang.vn" />
        </div>
        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium">
            Mật khẩu
          </label>
          <div className="relative">
            <input id="password" type={show ? "text" : "password"} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} disabled={loading} className={`${input} pr-11`} />
            <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Ẩn mật khẩu" : "Hiện mật khẩu"} className="absolute inset-y-0 right-0 px-3 text-[#a5afce]">
              {show ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <Button type="submit" disabled={loading} className="h-11 w-full font-semibold">
          {loading ? "Đang đăng nhập..." : "Đăng nhập"}
        </Button>
      </form>
      <Link href="/" className="mt-5 block text-center text-sm text-[#a5afce] hover:text-white">
        Về cửa hàng
      </Link>
    </div>
  );
}
