import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

/** Hàng 5 sao, tô theo điểm (4.6 tô 4,6 sao). */
const Stars = ({ value, className }: { value: number; className?: string }) => (
  <span role="img" aria-label={`${value.toLocaleString("vi-VN")} trên 5 sao`} className={cn("relative inline-flex", className)}>
    {[1, 2, 3, 4, 5].map((n) => (
      <span key={n} className="relative h-4 w-4">
        <Star className="absolute inset-0 h-4 w-4 text-accent" />
        <span className="absolute inset-0 overflow-hidden" style={{ width: `${Math.max(0, Math.min(1, value - n + 1)) * 100}%` }}>
          <Star className="h-4 w-4 max-w-none fill-accent text-accent" />
        </span>
      </span>
    ))}
  </span>
);

export default Stars;
