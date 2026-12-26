"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { errorMessage } from "@/components/checkout/error-message";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/http";

const LogoutButton = () => {
  const router = useRouter();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const logout = async () => {
    setSending(true);
    setError("");
    try {
      await api("/auth/logout", {});
      router.replace("/login");
      router.refresh();
    } catch (e) {
      setError(errorMessage(e));
      setSending(false);
    }
  };

  return (
    <div>
      <Button variant="outline" className="border-primary disabled:opacity-60" disabled={sending} onClick={logout}>
        {sending ? "Đang đăng xuất…" : "Đăng xuất"}
      </Button>
      {error && (
        <p role="alert" className="mt-1 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
};

export default LogoutButton;
