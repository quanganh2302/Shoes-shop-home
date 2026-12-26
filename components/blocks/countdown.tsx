"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const DAY = 86_400_000;
const MAX_DAYS = 30;

const dateText = (iso: string) => new Date(iso).toLocaleDateString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });

/** Đếm ngược tới hạn khuyến mãi. Hạn còn xa hơn 30 ngày thì chỉ ghi ngày. */
const Countdown = ({ endsAt }: { endsAt: string }) => {
  const router = useRouter();
  const refreshed = useRef(false);
  // null ở lần vẽ đầu để HTML từ server khớp
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => {
      const ms = Math.max(0, Date.parse(endsAt) - Date.now());
      setLeft(ms);
      if (ms === 0 && !refreshed.current) {
        refreshed.current = true;
        router.refresh();
      }
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [endsAt, router]);

  if (left !== null && left > MAX_DAYS * DAY) return <p className="text-sm font-semibold">Áp dụng đến {dateText(endsAt)}</p>;

  const seconds = Math.floor((left ?? 0) / 1000);
  const parts = [
    ["ngày", Math.floor(seconds / 86400)],
    ["giờ", Math.floor(seconds / 3600) % 24],
    ["phút", Math.floor(seconds / 60) % 60],
    ["giây", seconds % 60],
  ] as const;

  return (
    <div className={left === null ? "invisible" : undefined}>
      <span className="sr-only">Kết thúc ngày {dateText(endsAt)}</span>
      <div aria-hidden className="flex items-center gap-2">
        <span className="hidden text-sm font-semibold sm:inline">Kết thúc sau</span>
        {parts.map(([label, value]) => (
          <span key={label} className="min-w-11 rounded-md bg-primary px-1.5 py-1 text-center text-white">
            <span className="block text-lg font-bold leading-5 tabular-nums">{String(value).padStart(2, "0")}</span>
            <span className="block text-[11px] leading-4">{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Countdown;
