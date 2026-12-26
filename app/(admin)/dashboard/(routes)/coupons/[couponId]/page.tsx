import { notFound } from "next/navigation";
import prismadb from "@/lib/prismadb";
import { EntityForm } from "@/admin/components/crud/entity-form";
import { toDateInput } from "@/admin/lib/format";

export default async function CouponPage({ params }: { params: { couponId: string } }) {
  const isNew = params.couponId === "new";
  const item = isNew ? null : await prismadb.coupon.findUnique({ where: { id: params.couponId } });
  if (!isNew && !item) notFound();
  return (
    <EntityForm
      title={item ? "Sửa mã giảm giá" : "Thêm mã giảm giá"}
      isEdit={!!item}
      fields={[
        { name: "code", label: "Mã", required: true, placeholder: "TET2027", hint: "3 đến 20 chữ cái không dấu hoặc số" },
        { name: "kind", label: "Kiểu giảm", type: "select", required: true, options: [{ value: "PERCENT", label: "Theo phần trăm" }, { value: "FIXED", label: "Số tiền cố định" }] },
        { name: "value", label: "Mức giảm", type: "number", required: true, min: 1, hint: "Phần trăm hoặc số tiền ₫, theo kiểu giảm" },
        { name: "maxDiscount", label: "Giảm tối đa (₫)", type: "number", min: 1, hint: "Chỉ dùng cho kiểu phần trăm, để trống là không giới hạn" },
        { name: "minSubtotal", label: "Đơn tối thiểu (₫)", type: "number", min: 0, hint: "Để trống là mọi đơn" },
        { name: "usageLimit", label: "Tổng số lượt dùng", type: "number", min: 1, hint: "Để trống là không giới hạn" },
        { name: "date.from", label: "Ngày bắt đầu", type: "date", required: true },
        { name: "date.to", label: "Ngày kết thúc", type: "date", required: true, endOfDay: true },
        { name: "isPublic", label: "Hiện sẵn ở giỏ hàng", type: "select", required: true, options: [{ value: "yes", label: "Có" }, { value: "no", label: "Không, chỉ ai có mã mới dùng" }] },
        { name: "description", label: "Mô tả cho khách", type: "textarea", required: true, placeholder: "Giảm 10%, tối đa 200.000 ₫" },
      ]}
      initial={{
        code: item?.code ?? "",
        kind: item?.kind ?? "PERCENT",
        value: item ? String(item.value) : "",
        maxDiscount: item?.maxDiscount ? String(item.maxDiscount) : "",
        minSubtotal: item?.minSubtotal ? String(item.minSubtotal) : "",
        usageLimit: item?.usageLimit ? String(item.usageLimit) : "",
        "date.from": toDateInput(item?.startDate ?? new Date()),
        "date.to": item ? toDateInput(item.endDate) : "",
        isPublic: item && !item.isPublic ? "no" : "yes",
        description: item?.description ?? "",
      }}
      apiPath={item ? `/api/coupons/${item.id}` : "/api/coupons"}
      listPath="/dashboard/coupons"
    />
  );
}
