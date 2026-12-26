import { notFound } from "next/navigation";
import prismadb from "@/lib/prismadb";
import { EntityForm } from "@/admin/components/crud/entity-form";
import { toDateInput } from "@/admin/lib/format";

export default async function PromotionPage({ params }: { params: { promotionId: string } }) {
  const isNew = params.promotionId === "new";
  const item = isNew ? null : await prismadb.promotion.findUnique({ where: { id: params.promotionId } });
  if (!isNew && !item) notFound();
  return (
    <EntityForm
      title={item ? "Sửa khuyến mãi" : "Thêm khuyến mãi"}
      isEdit={!!item}
      fields={[
        { name: "name", label: "Tên chương trình", required: true },
        { name: "discountRate", label: "Phần trăm giảm", type: "number", required: true, min: 1, max: 100 },
        { name: "date.from", label: "Ngày bắt đầu", type: "date", required: true },
        { name: "date.to", label: "Ngày kết thúc", type: "date", required: true, endOfDay: true },
        { name: "description", label: "Mô tả", type: "textarea", required: true },
      ]}
      initial={{
        name: item?.name ?? "",
        discountRate: item ? String(Number(item.discountRate)) : "",
        "date.from": item ? toDateInput(item.startDate) : "",
        "date.to": item ? toDateInput(item.endDate) : "",
        description: item?.description ?? "",
      }}
      apiPath={item ? `/api/promotions/${item.id}` : "/api/promotions"}
      listPath="/dashboard/promotions"
    />
  );
}
