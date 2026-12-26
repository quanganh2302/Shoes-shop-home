"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Trash } from "lucide-react";
import toast from "react-hot-toast";
import axios from "@/admin/lib/axios";
import { errorText } from "@/admin/lib/error-text";
import { AlertModal } from "@/admin/components/modals/alert-modal";
import { Button } from "@/admin/components/ui/button";
import { Input } from "@/admin/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/admin/components/ui/select";
import { Page, PageHeader, panel } from "./page";

export type Field = {
  /** "date.from" sẽ được gửi thành { date: { from } } */
  name: string;
  label: string;
  type?: "text" | "email" | "password" | "number" | "tel" | "select" | "color" | "date" | "textarea";
  required?: boolean;
  options?: { value: string; label: string }[];
  placeholder?: string;
  hint?: string;
  min?: number;
  max?: number;
  /** Ngày kết thúc tính đến hết ngày theo giờ Việt Nam */
  endOfDay?: boolean;
};

interface EntityFormProps {
  title: string;
  isEdit: boolean;
  fields: Field[];
  initial: Record<string, string>;
  /** POST khi tạo mới, PATCH và DELETE khi sửa */
  apiPath: string;
  listPath: string;
  /** Giá trị đã có (chữ thường), không được trùng */
  taken?: Record<string, string[]>;
}

export function EntityForm({ title, isEdit, fields, initial, apiPath, listPath, taken }: EntityFormProps) {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const set = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  const done = (message: string) => {
    router.push(listPath);
    router.refresh();
    toast.success(message);
  };

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const body: Record<string, any> = {};
    for (const field of fields) {
      const raw = values[field.name] ?? "";
      const value = field.type === "password" ? raw : raw.trim();
      if (field.required && !value) return toast.error(`Vui lòng nhập ${field.label.toLowerCase()}`);
      if (taken?.[field.name]?.includes(value.toLowerCase())) return toast.error(`${field.label} đã tồn tại`);
      let out: string | number | null = value || null;
      if (value && field.type === "number") out = Number(value);
      if (value && field.type === "date") out = `${value}T${field.endOfDay ? "23:59:59" : "00:00:00"}+07:00`;
      const [head, tail] = field.name.split(".");
      if (tail) body[head] = { ...body[head], [tail]: out };
      else body[head] = out;
    }
    try {
      setLoading(true);
      await (isEdit ? axios.patch(apiPath, body) : axios.post(apiPath, body));
      done(isEdit ? "Đã lưu thay đổi" : "Đã tạo mới");
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setLoading(false);
    }
  };

  const onDelete = async () => {
    try {
      setLoading(true);
      await axios.delete(apiPath);
      done("Đã xoá");
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setLoading(false);
      setOpen(false);
    }
  };

  const control = (field: Field) => {
    const value = values[field.name] ?? "";
    const common = { id: field.name, disabled: loading, placeholder: field.placeholder };
    if (field.type === "select") {
      return (
        <Select value={value} onValueChange={(v) => set(field.name, v)} disabled={loading}>
          <SelectTrigger id={field.name}>
            <SelectValue placeholder={field.placeholder ?? "Chọn..."} />
          </SelectTrigger>
          <SelectContent>
            {field.options?.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    }
    if (field.type === "textarea") {
      return <textarea {...common} rows={4} value={value} onChange={(e) => set(field.name, e.target.value)} className="w-full rounded-md border border-input bg-white px-3 py-2 text-sm" />;
    }
    const input = (
      <Input
        {...common}
        type={field.type === "color" || !field.type ? "text" : field.type}
        min={field.min}
        max={field.max}
        autoComplete={field.type === "password" ? "new-password" : "off"}
        value={value}
        onChange={(e) => set(field.name, e.target.value)}
      />
    );
    if (field.type !== "color") return input;
    return (
      <div className="flex gap-2">
        <input
          type="color"
          aria-label="Chọn màu"
          disabled={loading}
          value={/^#[0-9a-fA-F]{6}$/.test(value) ? value : "#000000"}
          onChange={(e) => set(field.name, e.target.value)}
          className="h-10 w-12 shrink-0 rounded-md border"
        />
        {input}
      </div>
    );
  };

  return (
    <Page>
      <AlertModal isOpen={open} loading={loading} onClose={() => setOpen(false)} onConfirm={onDelete} />
      <PageHeader title={title}>
        {isEdit && (
          <Button type="button" disabled={loading} variant="destructive" onClick={() => setOpen(true)}>
            <Trash className="mr-2 h-4 w-4" />
            Xoá
          </Button>
        )}
      </PageHeader>
      <form onSubmit={onSubmit} noValidate className={`${panel} space-y-6 p-6`}>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {fields.map((field) => (
            <div key={field.name} className={`space-y-2 ${field.type === "textarea" ? "md:col-span-2 xl:col-span-3" : ""}`}>
              <label htmlFor={field.name} className="text-sm font-medium">
                {field.label}
                {field.required && <span className="text-red-600"> *</span>}
              </label>
              {control(field)}
              {field.type === "date" && values[field.name] && (
                <p className="text-xs text-muted-foreground">{values[field.name].split("-").reverse().join("/")}</p>
              )}
              {field.hint && <p className="text-xs text-muted-foreground">{field.hint}</p>}
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <Button type="submit" disabled={loading}>
            {isEdit ? "Lưu thay đổi" : "Tạo mới"}
          </Button>
          <Button asChild variant="outline">
            <Link href={listPath}>Quay lại</Link>
          </Button>
        </div>
      </form>
    </Page>
  );
}
