"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { OrderStatusKey } from "@/lib/shop-types";
import { AlertModal } from "@/admin/components/modals/alert-modal";
import { Button } from "@/admin/components/ui/button";
import axios from "@/admin/lib/axios";
import { errorText } from "@/admin/lib/error-text";

const ACTION_LABEL: Record<OrderStatusKey, string> = {
  PENDING: "Chờ xác nhận",
  CONFIRMED: "Xác nhận đơn",
  SHIPPING: "Giao hàng",
  COMPLETED: "Hoàn thành đơn",
  CANCELLED: "Huỷ đơn",
};

export function OrderActions({ orderId, next, canPay }: { orderId: string; next: OrderStatusKey[]; canPay: boolean }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);

  const patch = async (body: { status: OrderStatusKey } | { isPaid: boolean }) => {
    try {
      setLoading(true);
      await axios.patch(`/api/orders/${orderId}`, body);
      toast.success("Đã cập nhật đơn hàng");
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setLoading(false);
      setConfirmCancel(false);
      // Tải lại cả khi lỗi: đơn có thể vừa được người khác cập nhật.
      router.refresh();
    }
  };

  if (!next.length && !canPay) return null;

  return (
    <div className="flex flex-wrap gap-2">
      <AlertModal
        isOpen={confirmCancel}
        loading={loading}
        onClose={() => setConfirmCancel(false)}
        onConfirm={() => patch({ status: "CANCELLED" })}
        title="Huỷ đơn hàng này?"
        description="Số lượng sản phẩm trong đơn sẽ được hoàn lại kho. Không thể mở lại đơn đã huỷ."
        confirmLabel="Huỷ đơn"
      />
      {next.map((status) => (
        <Button
          key={status}
          disabled={loading}
          variant={status === "CANCELLED" ? "destructive" : "default"}
          onClick={() => (status === "CANCELLED" ? setConfirmCancel(true) : patch({ status }))}
        >
          {ACTION_LABEL[status]}
        </Button>
      ))}
      {canPay && (
        <Button disabled={loading} variant="outline" onClick={() => patch({ isPaid: true })}>
          Đánh dấu đã thanh toán
        </Button>
      )}
    </div>
  );
}
