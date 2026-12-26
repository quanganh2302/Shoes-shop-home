import SectionHeading from "@/components/blocks/section-heading";
import Stars from "@/components/blocks/stars";
import { ShopProduct, ShopReview } from "@/lib/shop-types";

interface Props {
  rating: ShopProduct["rating"];
  list: ShopReview[];
  byStar: { star: number; count: number }[];
  className?: string;
}

const day = (iso: string) => new Date(iso).toLocaleDateString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });

const Reviews = ({ rating, list, byStar, className }: Props) => (
  <section id="danh-gia" className={className}>
    <SectionHeading title={`Đánh giá (${rating.count})`} />
    {rating.count === 0 ? (
      <p className="font-futura text-muted-foreground">Chưa có đánh giá. Khách đã nhận hàng có thể viết đánh giá ở trang đơn hàng.</p>
    ) : (
      <div className="grid gap-8 font-futura md:grid-cols-[240px_minmax(0,1fr)]">
        <div>
          <p className="text-5xl font-bold">{rating.average.toLocaleString("vi-VN")}</p>
          <Stars value={rating.average} className="mt-1" />
          <ul className="mt-4 space-y-1.5 text-sm">
            {byStar.map(({ star, count }) => (
              <li key={star} className="flex items-center gap-2">
                <span className="w-10">{star} sao</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                  <span className="block h-full bg-accent" style={{ width: `${(count / rating.count) * 100}%` }} />
                </span>
                <span className="w-5 text-right text-muted-foreground">{count}</span>
              </li>
            ))}
          </ul>
        </div>
        <ul className="max-h-[520px] divide-y divide-borderLine overflow-y-auto pr-2" tabIndex={0} aria-label="Danh sách đánh giá">
          {list.map((r) => (
            <li key={r.id} className="py-4 first:pt-0">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-semibold">{r.author}</span>
                <Stars value={r.rating} />
                <span className="text-sm text-muted-foreground">{day(r.createdAt)}</span>
              </p>
              <p className="text-sm text-muted-foreground">Đã mua: {r.bought}</p>
              <p className="mt-1.5 break-words">{r.comment}</p>
            </li>
          ))}
        </ul>
      </div>
    )}
  </section>
);

export default Reviews;
