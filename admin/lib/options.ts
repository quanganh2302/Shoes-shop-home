// Lựa chọn sản phẩm: tên trùng giữa các màu nên phải kèm màu và SKU.
import prismadb from "@/lib/prismadb";

export const productOptions = async () =>
  (await prismadb.product.findMany({ include: { Color: true }, orderBy: [{ name: "asc" }, { SKU: "asc" }] })).map((p) => ({
    value: p.id,
    label: `${p.name} - ${p.Color.name} (${p.SKU})`,
  }));
