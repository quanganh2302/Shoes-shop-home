import Link from "next/link";
import type { ReviewStatus } from "@prisma/client";
import prismadb from "@/lib/prismadb";
import { Page, PageHeader, panel } from "@/admin/components/crud/page";
import { ReviewActions } from "@/admin/components/reviews/review-actions";
import { formatDateTime } from "@/admin/lib/format";
import { variantLabel } from "@/lib/shop-types";

const LABEL: Record<ReviewStatus, string> = { PENDING: "Chờ duyệt", APPROVED: "Đang hiện", HIDDEN: "Đã ẩn" };
const STATUSES = Object.keys(LABEL) as ReviewStatus[];

export default async function ReviewsPage({ searchParams }: { searchParams: { status?: string } }) {
  const status = STATUSES.find((s) => s === searchParams.status) ?? "PENDING";
  const [counts, reviews] = await Promise.all([
    prismadb.review.groupBy({ by: ["status"], _count: { _all: true } }),
    prismadb.review.findMany({
      where: { status },
      include: { OrderItem: { select: { name: true, colorName: true, sizeValue: true, Order: { select: { id: true, code: true, customerName: true } } } } },
      orderBy: { createdAt: "desc" },
      take: 100,
    }),
  ]);

  return (
    <Page>
      <PageHeader title="Đánh giá" description="Khách đã nhận hàng mới viết được. Đánh giá chỉ hiện trên web sau khi duyệt." />
      <nav aria-label="Lọc theo tình trạng" className="flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <Link
            key={s}
            href={{ pathname: "/dashboard/reviews", query: { status: s } }}
            aria-current={s === status ? "page" : undefined}
            className={`rounded-full border px-4 py-2 text-sm font-medium ${s === status ? "border-[#080a12] bg-[#080a12] text-white" : "border-[#dce1ec] bg-white text-[#68708d]"}`}
          >
            {LABEL[s]} ({counts.find((c) => c.status === s)?._count._all ?? 0})
          </Link>
        ))}
      </nav>
      {reviews.length ? (
        <ul className="space-y-3">
          {reviews.map((review) => (
            <li key={review.id} className={`${panel} flex flex-wrap items-start justify-between gap-4 p-5`}>
              <div className="min-w-0 flex-1 basis-80">
                <p className="font-semibold">
                  <span className="text-amber-700" aria-label={`${review.rating} trên 5 sao`}>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</span>{" "}
                  {review.OrderItem.name}, màu {variantLabel(review.OrderItem.colorName, review.OrderItem.sizeValue)}
                </p>
                <p className="mt-2 break-words">{review.comment}</p>
                <p className="mt-2 text-sm text-[#68708d]">
                  {review.OrderItem.Order.customerName} · đơn{" "}
                  <Link href={`/dashboard/orders/${review.OrderItem.Order.id}`} className="underline underline-offset-4">{review.OrderItem.Order.code}</Link>
                  {" · "}{formatDateTime(review.createdAt)}
                </p>
              </div>
              <ReviewActions id={review.id} status={review.status} />
            </li>
          ))}
        </ul>
      ) : (
        <p className={`${panel} p-10 text-center text-[#68708d]`}>Không có đánh giá nào ở mục này</p>
      )}
    </Page>
  );
}
