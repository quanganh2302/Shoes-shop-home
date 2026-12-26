"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Copy, Trash } from "lucide-react";
import toast from "react-hot-toast";
import { AlertModal } from "@/admin/components/modals/alert-modal";
import { Page, PageHeader, panel } from "@/admin/components/crud/page";
import { Button } from "@/admin/components/ui/button";
import ImageUpload from "@/admin/components/ui/image-upload";
import { Input } from "@/admin/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/admin/components/ui/select";
import axios from "@/admin/lib/axios";
import { errorText } from "@/admin/lib/error-text";

type Option = { value: string; label: string };
type Values = {
  name: string;
  modelCode: string;
  SKU: string;
  price: string;
  description: string;
  categoryId: string;
  brandId: string;
  styleId: string;
  colorId: string;
  promotionId: string;
  avatarURL: string;
  images: string[];
  isFeatured: boolean;
  isArchived: boolean;
};

interface ProductFormProps {
  productId: string | null;
  linkFromId?: string;
  initial: Values;
  /** size -> số lượng; size không có mặt nghĩa là không bán */
  initialStock: Record<string, string>;
  sizes: string[];
  categories: Option[];
  brands: Option[];
  styles: Option[];
  colors: Option[];
  promotions: Option[];
}

const NONE = "none";

function Label({ text, required, children, hint }: { text: string; required?: boolean; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium">
        {text}
        {required && <span className="text-red-600"> *</span>}
      </span>
      {children}
      {hint && <span className="block text-xs text-muted-foreground">{hint}</span>}
    </label>
  );
}

export function ProductForm({ productId, linkFromId, initial, initialStock, sizes, categories, brands, styles, colors, promotions }: ProductFormProps) {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [stock, setStock] = useState(initialStock);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const set = <K extends keyof Values>(key: K, value: Values[K]) => setValues((current) => ({ ...current, [key]: value }));

  const done = (message: string) => {
    router.push("/dashboard/products");
    router.refresh();
    toast.success(message);
  };

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    // Chỉ gửi size có thay đổi để không ghi đè tồn kho vừa bị trừ bởi đơn mới
    const changes: Record<string, number | null> = {};
    for (const size of sizes) {
      const value = (stock[size] ?? "").trim();
      const before = productId ? initialStock[size] ?? "" : "";
      if (value === before) continue;
      if (value && !/^\d+$/.test(value)) return toast.error(`Tồn kho size ${size} phải là số nguyên từ 0 trở lên`);
      changes[size] = value ? Number(value) : null;
    }
    const body = { ...values, price: Number(values.price), avatarURL: values.avatarURL || values.images[0] || "", stock: changes, linkFromId };
    try {
      setLoading(true);
      await (productId ? axios.patch(`/api/products/${productId}`, body) : axios.post("/api/products", body));
      done(productId ? "Đã lưu sản phẩm" : "Đã tạo sản phẩm");
    } catch (error) {
      toast.error(errorText(error));
      setLoading(false);
    }
  };

  const onDelete = async () => {
    try {
      setLoading(true);
      await axios.delete(`/api/products/${productId}`);
      done("Đã xoá sản phẩm");
    } catch (error) {
      toast.error(errorText(error));
      setLoading(false);
    } finally {
      setOpen(false);
    }
  };

  const select = (key: "categoryId" | "brandId" | "styleId" | "colorId", label: string, options: Option[]) => (
    <Label text={label} required>
      <Select value={values[key]} onValueChange={(v) => set(key, v)} disabled={loading}>
        <SelectTrigger>
          <SelectValue placeholder={`Chọn ${label.toLowerCase()}`} />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Label>
  );

  const check = (key: "isFeatured" | "isArchived", label: string, hint: string) => (
    <label className="flex cursor-pointer items-start gap-3 rounded-md border p-4">
      <input type="checkbox" checked={values[key]} onChange={(e) => set(key, e.target.checked)} disabled={loading} className="mt-1 h-4 w-4" />
      <span>
        <span className="block text-sm font-medium">{label}</span>
        <span className="mt-1 block text-xs text-muted-foreground">{hint}</span>
      </span>
    </label>
  );

  return (
    <Page>
      <AlertModal
        isOpen={open}
        loading={loading}
        onClose={() => setOpen(false)}
        onConfirm={onDelete}
        description={`Xoá "${initial.name}" cùng tồn kho của nó. Đơn hàng cũ vẫn được giữ. Thao tác này không thể hoàn tác.`}
      />
      <PageHeader
        title={productId ? "Sửa sản phẩm" : linkFromId ? "Thêm màu khác" : "Thêm sản phẩm"}
        description={linkFromId ? `Đã điền sẵn thông tin từ ${initial.name}. Chọn màu, SKU, ảnh và nhập tồn kho.` : undefined}
      >
        {productId && (
          <>
            <Button asChild variant="outline">
              <Link href={{ pathname: "/dashboard/products/new", query: { from: productId } }}>
                <Copy className="mr-2 h-4 w-4" />
                Thêm màu khác
              </Link>
            </Button>
            <Button type="button" disabled={loading} variant="destructive" onClick={() => setOpen(true)}>
              <Trash className="mr-2 h-4 w-4" />
              Xoá
            </Button>
          </>
        )}
      </PageHeader>
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <section className={`${panel} space-y-5 p-6`}>
          <h2 className="text-lg font-bold">Thông tin</h2>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            <Label text="Tên sản phẩm" required>
              <Input value={values.name} onChange={(e) => set("name", e.target.value)} disabled={loading} />
            </Label>
            <Label text="Mã mẫu giày" hint="Các sản phẩm cùng mã được hiển thị là các màu của một đôi giày">
              <Input value={values.modelCode} onChange={(e) => set("modelCode", e.target.value)} disabled={loading} placeholder="aero-run" />
            </Label>
            <Label text="SKU" required hint="Mã riêng của màu này, không trùng">
              <Input value={values.SKU} onChange={(e) => set("SKU", e.target.value)} disabled={loading} placeholder="AERO-RUN-DEN" />
            </Label>
            <Label text="Giá (VNĐ)" required hint={Number(values.price) > 0 ? `${Number(values.price).toLocaleString("vi-VN")} ₫` : undefined}>
              <Input type="number" min={1} step={1} value={values.price} onChange={(e) => set("price", e.target.value)} disabled={loading} placeholder="1290000" />
            </Label>
            {select("categoryId", "Danh mục", categories)}
            {select("colorId", "Màu", colors)}
            {select("brandId", "Thương hiệu", brands)}
            {select("styleId", "Kiểu dáng", styles)}
            <Label text="Khuyến mãi">
              <Select value={values.promotionId || NONE} onValueChange={(v) => set("promotionId", v === NONE ? "" : v)} disabled={loading}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={NONE}>Không khuyến mãi</SelectItem>
                  {promotions.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Label>
          </div>
          <Label text="Mô tả" required>
            <textarea value={values.description} onChange={(e) => set("description", e.target.value)} disabled={loading} rows={4} className="w-full rounded-md border border-input bg-white px-3 py-2 text-sm" />
          </Label>
          <div className="grid gap-4 md:grid-cols-2">
            {check("isFeatured", "Nổi bật", "Hiển thị ở trang chủ")}
            {check("isArchived", "Ẩn sản phẩm", "Không hiển thị ở cửa hàng")}
          </div>
        </section>
        <section className={`${panel} space-y-5 p-6`}>
          <h2 className="text-lg font-bold">Hình ảnh</h2>
          <div className="space-y-2">
            <p className="text-sm font-medium">Ảnh đại diện</p>
            <p className="text-xs text-muted-foreground">Để trống sẽ dùng ảnh đầu tiên bên dưới</p>
            <ImageUpload value={values.avatarURL ? [values.avatarURL] : []} disabled={loading} onChange={(url) => set("avatarURL", url)} onRemove={() => set("avatarURL", "")} />
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium">
              Ảnh sản phẩm<span className="text-red-600"> *</span>
            </p>
            <ImageUpload
              value={values.images}
              disabled={loading}
              onChange={(url) => setValues((c) => (c.images.includes(url) ? c : { ...c, images: [...c.images, url] }))}
              onRemove={(url) => setValues((c) => ({ ...c, images: c.images.filter((i) => i !== url) }))}
            />
          </div>
        </section>
        <section className={`${panel} space-y-4 p-6`}>
          <div>
            <h2 className="text-lg font-bold">Tồn kho theo size</h2>
            <p className="mt-1 text-sm text-muted-foreground">Để trống nếu không bán size đó, nhập 0 nếu đã hết hàng.</p>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-8">
            {sizes.map((size) => (
              <Label key={size} text={`Size ${size}`}>
                <Input type="number" min={0} step={1} value={stock[size] ?? ""} onChange={(e) => setStock((c) => ({ ...c, [size]: e.target.value }))} disabled={loading} />
              </Label>
            ))}
          </div>
        </section>
        <div className="flex gap-2">
          <Button type="submit" disabled={loading}>
            {productId ? "Lưu thay đổi" : "Tạo sản phẩm"}
          </Button>
          <Button asChild variant="outline">
            <Link href="/dashboard/products">Quay lại</Link>
          </Button>
        </div>
      </form>
    </Page>
  );
}
