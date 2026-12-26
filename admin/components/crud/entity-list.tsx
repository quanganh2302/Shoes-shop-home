"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/admin/components/ui/button";
import { Column, DataTable } from "@/admin/components/ui/data-table";
import { Page, PageHeader } from "./page";
import { RowActions } from "./row-actions";

export type EntityRow = { id: string; name: string; editHref: string; apiPath: string; [key: string]: string };

interface EntityListProps {
  title: string;
  description: string;
  newHref: string;
  columns: { key: string; label: string; type?: "color" }[];
  rows: EntityRow[];
}

export function EntityList({ title, description, newHref, columns, rows }: EntityListProps) {
  const tableColumns: Column<EntityRow>[] = [
    ...columns.map(({ key, label, type }) => ({
      key,
      label,
      render:
        type === "color"
          ? (row: EntityRow) => (
              <span className="flex items-center gap-2">
                <span className="h-5 w-5 rounded-full border" style={{ backgroundColor: row[key] }} />
                {row[key]}
              </span>
            )
          : undefined,
    })),
    { key: "actions", label: "Thao tác", render: (row) => <RowActions editHref={row.editHref} apiPath={row.apiPath} name={row.name} /> },
  ];

  return (
    <Page>
      <PageHeader title={`${title} (${rows.length})`} description={description}>
        <Button asChild>
          <Link href={newHref}>
            <Plus className="mr-2 h-4 w-4" />
            Thêm mới
          </Link>
        </Button>
      </PageHeader>
      <DataTable columns={tableColumns} rows={rows} searchKeys={columns.map((c) => c.key)} />
    </Page>
  );
}
