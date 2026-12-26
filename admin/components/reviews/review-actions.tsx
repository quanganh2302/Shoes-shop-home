"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Button } from "@/admin/components/ui/button";
import axios from "@/admin/lib/axios";
import { errorText } from "@/admin/lib/error-text";

export function ReviewActions({ id, status }: { id: string; status: "PENDING" | "APPROVED" | "HIDDEN" }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const change = async (next: "APPROVED" | "HIDDEN") => {
    try {
      setLoading(true);
      await axios.patch(`/api/reviews/${id}`, { status: next });
      toast.success(next === "APPROVED" ? "Đánh giá đã hiện trên web" : "Đã ẩn đánh giá");
      router.refresh();
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex gap-2">
      {status !== "APPROVED" && <Button disabled={loading} onClick={() => change("APPROVED")}>Duyệt</Button>}
      {status !== "HIDDEN" && <Button disabled={loading} variant="outline" onClick={() => change("HIDDEN")}>Ẩn</Button>}
    </div>
  );
}
