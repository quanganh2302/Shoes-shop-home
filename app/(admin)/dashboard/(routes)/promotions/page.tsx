import prismadb from "@/lib/prismadb";
import { EntityList } from "@/admin/components/crud/entity-list";
import { formatDate } from "@/admin/lib/format";

export default async function PromotionsPage() {
  const items = await prismadb.promotion.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <EntityList
      title="Khuyến mãi"
      description="Quản lý các chương trình giảm giá"
      newHref="/dashboard/promotions/new"
      columns={[
        { key: "name", label: "Tên chương trình" },
        { key: "discount", label: "Giảm" },
        { key: "startDate", label: "Bắt đầu" },
        { key: "endDate", label: "Kết thúc" },
      ]}
      rows={items.map((item) => ({
        id: item.id,
        name: item.name,
        discount: `${Number(item.discountRate)}%`,
        startDate: formatDate(item.startDate),
        endDate: formatDate(item.endDate),
        editHref: `/dashboard/promotions/${item.id}`,
        apiPath: `/api/promotions/${item.id}`,
      }))}
    />
  );
}
