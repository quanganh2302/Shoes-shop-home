"use client";

import { useState } from "react";
import { formatVnd } from "@/lib/format";
import { cn } from "@/lib/utils";

interface Point {
  label: string;
  title: string;
  amount: number;
  previous: number;
  orders: number;
}

const short = (value: number) =>
  value === 0 ? "0" : value >= 1_000_000 ? `${(value / 1_000_000).toLocaleString("vi-VN")} tr` : `${Math.round(value / 1000)}k`;

/** Bước chia trục tròn số (1, 2, 5 × 10ⁿ) để có khoảng 4 vạch. */
const niceStep = (max: number) => {
  const raw = Math.max(max, 1000) / 4;
  const power = 10 ** Math.floor(Math.log10(raw));
  return ([1, 2, 5, 10].find((n) => n * power >= raw) ?? 10) * power;
};

/** Cột: kỳ này. Đường xám: kỳ trước. Cùng một trục tiền. */
export function RevenueChart({ points }: { points: Point[] }) {
  const [active, setActive] = useState<number | null>(null);
  const highest = Math.max(...points.flatMap((p) => [p.amount, p.previous]));
  const step = niceStep(highest);
  const top = Math.max(step, Math.ceil(highest / step) * step);
  const ticks = Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step);
  const y = (value: number) => (value / top) * 100;
  const x = (index: number) => ((index + 0.5) / points.length) * 100;
  const every = Math.ceil(points.length / 7);
  const current = active === null ? null : points[active];

  const onKeyDown = (event: React.KeyboardEvent) => {
    const move = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!move) return;
    event.preventDefault();
    setActive((i) => Math.min(points.length - 1, Math.max(0, (i ?? (move > 0 ? -1 : points.length)) + move)));
  };

  return (
    <div>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#68708d]">
        <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-[#3f58c4]" />Kỳ này</span>
        <span className="flex items-center gap-2"><span className="h-0.5 w-4 bg-[#9aa3bd]" />Kỳ trước</span>
      </div>
      <div className="mt-4 flex gap-3">
        <div className="relative h-56 xl:h-80 w-12 shrink-0 text-right text-xs tabular-nums text-[#68708d]" aria-hidden="true">
          {ticks.map((t) => (
            <span key={t} className="absolute right-0 translate-y-1/2 whitespace-nowrap" style={{ bottom: `${y(t)}%` }}>{short(t)}</span>
          ))}
        </div>
        <div className="min-w-0 flex-1">
          <div
            className="relative h-56 xl:h-80 rounded outline-none focus-visible:ring-2 focus-visible:ring-[#3f58c4] focus-visible:ring-offset-4"
            tabIndex={0}
            role="group"
            aria-label="Biểu đồ doanh thu, dùng phím mũi tên trái phải để xem từng mốc"
            onKeyDown={onKeyDown}
            onBlur={() => setActive(null)}
            onPointerLeave={() => setActive(null)}
          >
            {ticks.map((t) => (
              <span key={t} className={cn("absolute inset-x-0 border-t", t === 0 ? "border-[#c5cad8]" : "border-[#eef0f5]")} style={{ bottom: `${y(t)}%` }} />
            ))}
            <div className="absolute inset-0 flex">
              {points.map((p, i) => (
                <div key={p.title} className="flex h-full flex-1 items-end justify-center px-px" onPointerEnter={() => setActive(i)} onPointerDown={() => setActive(i)}>
                  <span
                    className={cn("w-full max-w-6 rounded-t transition-colors", active === i ? "bg-[#2c3f99]" : "bg-[#3f58c4]")}
                    style={{ height: `${y(p.amount)}%` }}
                  />
                </div>
              ))}
            </div>
            <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <polyline
                points={points.map((p, i) => `${x(i)},${100 - y(p.previous)}`).join(" ")}
                fill="none" stroke="#9aa3bd" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke"
              />
            </svg>
            {current && active !== null && (
              <div
                className="pointer-events-none absolute top-0 z-10 w-max rounded-lg border border-[#e0e3eb] bg-white px-3 py-2 text-xs shadow-lg"
                style={x(active) > 50 ? { right: `${100 - x(active) + 3}%` } : { left: `${x(active) + 3}%` }}
                role="status"
              >
                <p className="text-[#68708d]">{current.title}</p>
                <p className="mt-1 text-sm font-bold text-[#1a212d]">{formatVnd(current.amount)}</p>
                <p className="text-[#68708d]">{current.orders} đơn hàng</p>
                <p className="mt-1 text-[#68708d]">Kỳ trước: <span className="font-semibold text-[#1a212d]">{formatVnd(current.previous)}</span></p>
              </div>
            )}
          </div>
          <div className="relative mt-2 h-4 text-xs text-[#68708d]" aria-hidden="true">
            {points.map((p, i) =>
              (points.length - 1 - i) % every === 0 ? (
                <span key={p.title} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${x(i)}%` }}>{p.label}</span>
              ) : null
            )}
          </div>
        </div>
      </div>
      <details className="mt-4 text-sm">
        <summary className="cursor-pointer text-xs font-medium text-[#68708d]">Xem bảng số liệu</summary>
        <div className="mt-3 max-h-64 overflow-auto">
          <table className="w-full min-w-[420px] text-left text-xs tabular-nums">
            <thead className="border-b text-[#68708d]">
              <tr>
                <th className="py-2 font-medium">Thời gian</th>
                <th className="py-2 text-right font-medium">Đơn hàng</th>
                <th className="py-2 text-right font-medium">Doanh thu</th>
                <th className="py-2 text-right font-medium">Kỳ trước</th>
              </tr>
            </thead>
            <tbody>
              {points.map((p) => (
                <tr key={p.title} className="border-b border-[#eef0f5] last:border-0">
                  <td className="py-2">{p.title}</td>
                  <td className="py-2 text-right">{p.orders}</td>
                  <td className="py-2 text-right font-semibold">{formatVnd(p.amount)}</td>
                  <td className="py-2 text-right">{formatVnd(p.previous)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
