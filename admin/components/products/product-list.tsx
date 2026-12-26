/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { assetUrl } from "@/lib/format";
import { Page, PageHeader } from "@/admin/components/crud/page";
import { RowActions } from "@/admin/components/crud/row-actions";
import { Button } from "@/admin/components/ui/button";
import { Column, DataTable } from "@/admin/components/ui/data-table";

export type ProductRow = {
  id: string;
  name: string;
  image: string;
  color: string;
  colorValue: string;
  sku: string;
  stock: number;
  price: string;
  category: string;
  isFeatured: boolean;
  isArchived: boolean;
};

const pill = "whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium";

const columns: Column<ProductRow>[] = [
  { key: "image", label: "Ảnh", render: (p) => <img src={assetUrl(p.image)} alt="" className="h-12 w-12 min-w-12 rounded-lg border object-cover" /> },
  {
    key: "name",
    label: "Tên sản phẩm",
    render: (p) => (
      <Link href={`/dashboard/products/${p.id}`} className="font-semibold underline-offset-4 hover:underline">
        {p.name}
      </Link>
    ),
  },
  {
    key: "color",
    label: "Màu",
    render: (p) => (
      <span className="flex items-center gap-2 whitespace-nowrap">
        <span className="h-4 w-4 rounded-full border" style={{ backgroundColor: p.colorValue }} />
        {p.color}
      </span>
    ),
  },
  { key: "sku", label: "SKU" },
  {
    key: "stock",
    label: "Tồn kho",
    render: (p) => <span className={p.stock === 0 ? "font-semibold text-red-700" : ""}>{p.stock}</span>,
  },
  { key: "price", label: "Giá", render: (p) => <span className="whitespace-nowrap">{p.price}</span> },
  { key: "category", label: "Danh mục" },
  {
    key: "status",
    label: "Trạng thái",
    render: (p) => (
      <span className="flex flex-wrap gap-1">
        <span className={`${pill} ${p.isArchived ? "bg-slate-100 text-slate-600" : "bg-emerald-50 text-emerald-700"}`}>{p.isArchived ? "Đã ẩn" : "Đang bán"}</span>
        {p.isFeatured && <span className={`${pill} bg-amber-50 text-amber-800`}>Nổi bật</span>}
      </span>
    ),
  },
  { key: "actions", label: "Thao tác", render: (p) => <RowActions editHref={`/dashboard/products/${p.id}`} apiPath={`/api/products/${p.id}`} name={`${p.name} - ${p.color}`} /> },
];

export function ProductList({ rows }: { rows: ProductRow[] }) {
  return (
    <Page>
      <PageHeader title={`Sản phẩm (${rows.length})`} description="Mỗi màu của một mẫu giày là một sản phẩm">
        <Button asChild>
          <Link href="/dashboard/products/new">
            <Plus className="mr-2 h-4 w-4" />
            Thêm mới
          </Link>
        </Button>
      </PageHeader>
      <DataTable columns={columns} rows={rows} searchKeys={["name", "color", "sku", "category"]} />
    </Page>
  );
}
