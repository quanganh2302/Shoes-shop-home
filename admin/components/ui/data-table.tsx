"use client";

import { useState } from "react";
import { slugify } from "@/lib/format";
import { panel } from "@/admin/components/crud/page";
import { Button } from "@/admin/components/ui/button";
import { Input } from "@/admin/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/admin/components/ui/table";

export type Column<T> = { key: string; label: string; render?: (row: T) => React.ReactNode };

const PAGE_SIZE = 10;

interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[];
  searchKeys: string[];
}

export function DataTable<T extends { id: string }>({ columns, rows, searchKeys }: DataTableProps<T>) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const value = (row: T, key: string) => String((row as Record<string, unknown>)[key] ?? "");

  // Tìm không phân biệt dấu: "giay" khớp "Giày"
  const needle = slugify(query) || query.trim().toLowerCase();
  const found = needle
    ? rows.filter((row) => searchKeys.some((key) => (slugify(value(row, key)) || value(row, key).toLowerCase()).includes(needle)))
    : rows;
  const pages = Math.max(1, Math.ceil(found.length / PAGE_SIZE));
  const current = Math.min(page, pages - 1);
  const visible = found.slice(current * PAGE_SIZE, (current + 1) * PAGE_SIZE);

  return (
    <div className="space-y-4">
      <Input
        type="search"
        aria-label="Tìm kiếm"
        placeholder="Tìm kiếm..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setPage(0);
        }}
        className="max-w-sm bg-white"
      />
      <div className={`${panel} overflow-hidden`}>
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((column) => (
                <TableHead key={column.key}>{column.label}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.length ? (
              visible.map((row) => (
                <TableRow key={row.id}>
                  {columns.map((column) => (
                    <TableCell key={column.key}>{column.render ? column.render(row) : value(row, column.key)}</TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
                  {needle ? "Không tìm thấy kết quả phù hợp" : "Chưa có dữ liệu"}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end gap-2">
        <span className="mr-2 text-sm text-muted-foreground">
          {found.length} mục · Trang {current + 1}/{pages}
        </span>
        <Button variant="outline" size="sm" onClick={() => setPage(current - 1)} disabled={current === 0}>
          Trước
        </Button>
        <Button variant="outline" size="sm" onClick={() => setPage(current + 1)} disabled={current >= pages - 1}>
          Sau
        </Button>
      </div>
    </div>
  );
}
