import prismadb from "@/lib/prismadb";
import { formatVnd } from "@/lib/format";
import { EntityList } from "@/admin/components/crud/entity-list";
import { formatDate } from "@/admin/lib/format";

export default async function CouponsPage() {
  const items = await prismadb.coupon.findMany({ orderBy: { createdAt: "desc" } });
  const now = new Date();
  return (
    <EntityList
      title="Mã giảm giá"
      description="Khách nhập mã ở giỏ hàng hoặc trang thanh toán"
      newHref="/dashboard/coupons/new"
      columns={[
        { key: "code", label: "Mã" },
        { key: "discount", label: "Mức giảm" },
        { key: "min", label: "Đơn từ" },
        { key: "used", label: "Đã dùng" },
        { key: "endDate", label: "Hết hạn" },
        { key: "state", label: "Tình trạng" },
      ]}
      rows={items.map((item) => ({
        id: item.id,
        name: item.code,
        code: item.code,
        discount:
          item.kind === "FIXED" ? formatVnd(item.value) : `${item.value}%${item.maxDiscount ? `, tối đa ${formatVnd(item.maxDiscount)}` : ""}`,
        min: item.minSubtotal ? formatVnd(item.minSubtotal) : "Mọi đơn",
        used: `${item.usedCount}${item.usageLimit ? ` / ${item.usageLimit}` : ""}`,
        endDate: formatDate(item.endDate),
        state:
          item.endDate < now
            ? "Hết hạn"
            : item.startDate > now
              ? "Chưa bắt đầu"
              : item.usageLimit !== null && item.usedCount >= item.usageLimit
                ? "Hết lượt"
                : item.isPublic
                  ? "Đang chạy"
                  : "Đang chạy (mã riêng)",
        editHref: `/dashboard/coupons/${item.id}`,
        apiPath: `/api/coupons/${item.id}`,
      }))}
    />
  );
}
