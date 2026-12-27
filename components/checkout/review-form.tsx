"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { errorMessage } from "@/components/checkout/error-message";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/http";
import { cn } from "@/lib/utils";

const LABELS = ["Rất tệ", "Chưa ổn", "Bình thường", "Tốt", "Rất tốt"];

interface Props {
  orderCode: string;
  item: { id: string; name: string; reviewed: boolean };
}

/** Viết đánh giá cho một sản phẩm trong đơn đã hoàn thành. */
const ReviewForm = ({ orderCode, item }: Props) => {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">(item.reviewed ? "done" : "idle");
  const [error, setError] = useState("");

  if (state === "done") return <p className="mt-2 text-sm text-primary" role="status">{item.reviewed ? "Bạn đã đánh giá sản phẩm này" : "Cảm ơn bạn. Đánh giá sẽ hiện sau khi cửa hàng duyệt."}</p>;
  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} aria-label={`Viết đánh giá ${item.name}`} className="mt-2 text-sm font-semibold text-primary underline underline-offset-4">
        Viết đánh giá
      </button>
    );
  }

  const send = async () => {
    if (!rating) return setError("Vui lòng chọn số sao");
    if (comment.trim().length < 5) return setError("Vui lòng viết ít nhất 5 ký tự");
    setState("sending");
    setError("");
    try {
      await api("/shop/reviews", { orderCode, orderItemId: item.id, rating, comment });
      setState("done");
    } catch (e) {
      setError(errorMessage(e));
      setState("idle");
    }
  };

  return (
    <div className="mt-3 space-y-3 rounded-lg bg-muted p-4">
      <div className="flex flex-wrap items-center gap-1" role="radiogroup" aria-label="Số sao">
        {LABELS.map((label, i) => (
          <button key={label} type="button" role="radio" aria-checked={rating === i + 1} aria-label={`${i + 1} sao, ${label}`} onClick={() => { setRating(i + 1); setError(""); }} className="p-1">
            <Star className={cn("h-7 w-7 text-accent", i < rating && "fill-accent")} />
          </button>
        ))}
        <span className="ml-2 text-sm font-semibold">{LABELS[rating - 1]}</span>
      </div>
      <textarea
        rows={3}
        maxLength={1000}
        aria-label={`Nhận xét về ${item.name}`}
        placeholder="Giày đi có vừa chân, có êm không?"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="w-full rounded-md border border-borderLine bg-background px-3 py-2 text-sm focus-visible:border-primary focus-visible:outline-none"
      />
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <div className="flex gap-2">
        <Button type="button" onClick={send} disabled={state === "sending"}>{state === "sending" ? "Đang gửi…" : "Gửi đánh giá"}</Button>
        <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Để sau</Button>
      </div>
    </div>
  );
};

export default ReviewForm;
