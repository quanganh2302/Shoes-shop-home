"use client";
import { Minus, Plus } from "lucide-react";

interface QtyProps {
  value: number;
  max: number;
  /** Tên sản phẩm, để trình đọc màn hình phân biệt các nút */
  label: string;
  onChange: (value: number) => void;
}

const button = "flex h-8 w-8 items-center justify-center hover:text-primary disabled:cursor-not-allowed disabled:opacity-30";

const QtyChange: React.FC<QtyProps> = ({ value, max, label, onChange }) => (
  <div role="group" aria-label={`Số lượng ${label}`} className="inline-flex items-center rounded-sm border border-borderLine">
    <button type="button" className={button} disabled={value <= 1} onClick={() => onChange(value - 1)} aria-label={`Giảm số lượng ${label}`}>
      <Minus className="h-3 w-3" />
    </button>
    <span className="w-8 text-center text-sm" aria-live="polite">
      {value}
    </span>
    <button type="button" className={button} disabled={value >= max} onClick={() => onChange(value + 1)} aria-label={`Tăng số lượng ${label}`}>
      <Plus className="h-3 w-3" />
    </button>
  </div>
);

export default QtyChange;
