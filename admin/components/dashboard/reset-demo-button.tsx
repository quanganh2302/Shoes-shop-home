"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RotateCcw } from "lucide-react";
import toast from "react-hot-toast";
import { AlertModal } from "@/admin/components/modals/alert-modal";
import { Button } from "@/admin/components/ui/button";
import axios from "@/admin/lib/axios";
import { errorText } from "@/admin/lib/error-text";

export function ResetDemoButton() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const reset = async () => {
    try {
      setLoading(true);
      await axios.post("/api/demo-reset");
      router.refresh();
      toast.success("Đã khôi phục dữ liệu demo");
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setLoading(false);
      setOpen(false);
    }
  };

  return (
    <>
      <AlertModal
        isOpen={open}
        loading={loading}
        onClose={() => setOpen(false)}
        onConfirm={reset}
        title="Khôi phục dữ liệu demo?"
        description="Toàn bộ sản phẩm và đơn hàng hiện có sẽ được thay bằng dữ liệu mẫu. Tài khoản được giữ nguyên."
        confirmLabel="Khôi phục"
      />
      <Button variant="outline" disabled={loading} onClick={() => setOpen(true)}>
        <RotateCcw className="mr-2 h-4 w-4" />
        {loading ? "Đang khôi phục..." : "Khôi phục dữ liệu demo"}
      </Button>
    </>
  );
}
