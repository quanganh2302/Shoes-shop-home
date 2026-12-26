// Dữ liệu mẫu cho bản demo. Chạy bằng "npm run db:seed" hoặc nút khôi phục trong admin.
// CẢNH BÁO: xoá toàn bộ sản phẩm và đơn hàng đang có, giữ nguyên tài khoản.
import { randomUUID } from "crypto";
import type { OrderStatus, PaymentMethod, Prisma, PrismaClient } from "@prisma/client";
import productImages from "../prisma/product-images.json";
import { slugify } from "./format";
import { shippingFor } from "./shop-types";

const IMAGES = productImages as Record<string, { color: string; images: string[] }[]>;

const COLORS: Record<string, { name: string; value: string }> = {
  den: { name: "Đen", value: "#1c1c1c" },
  trang: { name: "Trắng", value: "#ffffff" },
  do: { name: "Đỏ", value: "#d62828" },
  "xanh-duong": { name: "Xanh dương", value: "#2563eb" },
  "xanh-la": { name: "Xanh lá", value: "#2e9e5b" },
  vang: { name: "Vàng", value: "#f4c430" },
  hong: { name: "Hồng", value: "#f48fb1" },
  xam: { name: "Xám", value: "#8d8d8d" },
  be: { name: "Be", value: "#d8c3a5" },
  tim: { name: "Tím", value: "#7e57c2" },
  cam: { name: "Cam", value: "#f57c00" },
  nau: { name: "Nâu", value: "#7b4b2a" },
};

const GENDERS = ["Nam", "Nữ", "Trẻ em"];
const BRANDS = ["Wonders", "Nordstep", "Velora"];
const STYLES = ["Chạy bộ", "Sneaker", "Dã ngoại"];
const COLLECTIONS = ["Hàng mới về", "Bán chạy", "Êm chân mỗi ngày"];
const ADULT_MEN = ["39", "40", "41", "42", "43", "44"];
const ADULT_WOMEN = ["35", "36", "37", "38", "39", "40"];
const KIDS = ["28", "29", "30", "31", "32", "33"];

const MODELS = [
  { code: "aero-run", name: "Aero Run", gender: "Nam", style: "Chạy bộ", brand: "Nordstep", price: 1690000, sizes: ADULT_MEN, sale: "Ưu đãi chạy bộ", featured: true, collections: ["Hàng mới về", "Bán chạy"], description: "Giày chạy bộ nhẹ với thân lưới thoáng khí và đế đệm đàn hồi. Phù hợp chạy hằng ngày và đi bộ đường dài." },
  { code: "street-low", name: "Street Low", gender: "Nam", style: "Sneaker", brand: "Wonders", price: 1290000, sizes: ADULT_MEN, sale: null, featured: true, collections: ["Bán chạy"], description: "Sneaker cổ thấp dáng gọn, dễ phối với quần jean hay kaki. Lót trong êm và tháo rời được để vệ sinh." },
  { code: "trail-peak", name: "Trail Peak", gender: "Nam", style: "Dã ngoại", brand: "Nordstep", price: 2190000, sizes: ADULT_MEN, sale: null, featured: false, collections: ["Hàng mới về"], description: "Đế gai bám tốt trên đất và đá ướt, mũi giày gia cố chống va đập. Dành cho leo núi và những chuyến đi dài ngày." },
  { code: "luna-walk", name: "Luna Walk", gender: "Nữ", style: "Sneaker", brand: "Velora", price: 1190000, sizes: ADULT_WOMEN, sale: "Cuối mùa", featured: true, collections: ["Êm chân mỗi ngày", "Bán chạy"], description: "Kiểu dáng thanh thoát với đế cao vừa phải, đi cả ngày vẫn êm. Hợp với cả váy và quần ống rộng." },
  { code: "breeze-run", name: "Breeze Run", gender: "Nữ", style: "Chạy bộ", brand: "Nordstep", price: 1590000, sizes: ADULT_WOMEN, sale: "Ưu đãi chạy bộ", featured: true, collections: ["Hàng mới về"], description: "Thân giày ôm chân, đệm gót dày giúp giảm chấn khi tiếp đất. Lựa chọn tốt cho người mới bắt đầu chạy." },
  { code: "court-classic", name: "Court Classic", gender: "Nữ", style: "Sneaker", brand: "Wonders", price: 1390000, sizes: ADULT_WOMEN, sale: null, featured: false, collections: ["Êm chân mỗi ngày"], description: "Lấy cảm hứng từ giày quần vợt cổ điển, đường may gọn và đế cao su bền. Dễ lau chùi sau mỗi lần sử dụng." },
  { code: "mini-jump", name: "Mini Jump", gender: "Trẻ em", style: "Sneaker", brand: "Wonders", price: 690000, sizes: KIDS, sale: "Cuối mùa", featured: true, collections: ["Bán chạy"], description: "Sneaker cổ cao hoạ tiết kẻ caro cho bé, vải mềm và mũi giày bọc cao su bền. Dây buộc bản to, dễ tập xỏ và thắt." },
  { code: "kiddo-flex", name: "Kiddo Flex", gender: "Trẻ em", style: "Sneaker", brand: "Velora", price: 790000, sizes: KIDS, sale: null, featured: false, collections: ["Hàng mới về"], description: "Giày quai ngang bằng vải mềm cho bé, dễ xỏ và dễ tháo. Đế phẳng chống trượt, hợp cho những ngày đi học và đi chơi." },
];
// Một chương trình sắp hết để trang chủ có đồng hồ đếm ngược, một chương trình dài để shop luôn có hàng giảm giá
const PROMOTIONS = [
  { name: "Ưu đãi chạy bộ", description: "Giảm 20% giày chạy bộ", rate: 20, days: 365 },
  { name: "Cuối mùa", description: "Giảm 30% mẫu cuối mùa", rate: 30, days: 10 },
];

const CUSTOMERS = [
  ["Nguyễn Minh Anh", "0900000101", "12 Nguyễn Trãi, Thanh Xuân, Hà Nội"],
  ["Trần Gia Huy", "0900000102", "45 Lê Lợi, Quận 1, TP. Hồ Chí Minh"],
  ["Lê Bảo Ngọc", "0900000103", "8 Bạch Đằng, Hải Châu, Đà Nẵng"],
  ["Phạm Quang Huy", "0900000104", "102 Trần Phú, Hồng Bàng, Hải Phòng"],
  ["Vũ Mai Linh", "0900000105", "27 Hùng Vương, TP. Huế"],
  ["Đặng Hoàng Nam", "0900000106", "63 Nguyễn Văn Cừ, Ninh Kiều, Cần Thơ"],
  ["Bùi Thu Hà", "0900000107", "19 Quang Trung, Hà Đông, Hà Nội"],
];

const SURNAMES = ["Nguyễn", "Trần", "Lê", "Phạm", "Hoàng", "Đỗ", "Võ", "Phan"];
const GIVEN_NAMES = ["Thanh Tùng", "Khánh Linh", "Đức Anh", "Phương Thảo", "Hải Yến", "Tuấn Kiệt", "Ngọc Hân", "Minh Khôi", "Thu Trang", "Quốc Bảo"];
const ORDER_COUNT = 200;
const ORDER_DAYS = 168;

// Bộ số giả ngẫu nhiên cố định: mỗi lần khôi phục đều ra cùng một dữ liệu.
const makeRandom = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

export async function seedDemo(prisma: PrismaClient) {
  const random = makeRandom(7);
  const pick = <T,>(list: T[]) => list[Math.floor(random() * list.length)];
  const now = Date.now();
  const DAY = 24 * 60 * 60 * 1000;
  const withId = <T extends object>(row: T) => ({ id: randomUUID(), ...row });

  const colors = Object.entries(COLORS).map(([key, c]) => ({ key, ...withId(c) }));
  const brands = BRANDS.map((name) => withId({ name }));
  const styles = STYLES.map((name) => withId({ name }));
  const collections = COLLECTIONS.map((name) => withId({ name }));
  const promotions = PROMOTIONS.map(({ rate, days, ...p }) =>
    withId({ ...p, discountRate: rate, startDate: new Date(now - 30 * DAY), endDate: new Date(now + days * DAY) })
  );
  const categories = Array.from(new Set(MODELS.map((m) => `Giày ${m.style.toLowerCase()} ${m.gender}|${m.gender}`))).map((entry) => {
    const [name, genderName] = entry.split("|");
    return withId({ name, slug: slugify(name), genderName });
  });

  const products = MODELS.flatMap((m, modelIndex) =>
    (IMAGES[m.code] ?? []).map(({ color, images }, colorIndex) => ({
      ...withId({
        name: m.name,
        SKU: `${m.code}-${color}`.toUpperCase(),
        modelCode: m.code,
        description: m.description,
        price: m.price,
        images,
        avatarURL: images[0],
        isFeatured: m.featured && colorIndex === 0,
        createdAt: new Date(now - (modelIndex + colorIndex * MODELS.length) * DAY),
        categoryId: categories.find((c) => c.name === `Giày ${m.style.toLowerCase()} ${m.gender}`)!.id,
        brandId: brands.find((b) => b.name === m.brand)!.id,
        styleId: styles.find((s) => s.name === m.style)!.id,
        colorId: colors.find((c) => c.key === color)!.id,
        promotionId: promotions.find((p) => p.name === m.sale)?.id ?? null,
      }),
    }))
  );
  const items = products.flatMap((p) =>
    MODELS.find((m) => m.code === p.modelCode)!.sizes.map((sizeValue) => {
      const roll = random();
      // Khoảng 10% hết hàng, 15% sắp hết để demo đủ các trạng thái
      return { productId: p.id, sizeValue, qty_in_stoke: roll < 0.1 ? 0 : roll < 0.25 ? 1 + Math.floor(random() * 3) : 8 + Math.floor(random() * 20) };
    })
  );

  // 7 khách có địa chỉ riêng, cộng thêm khách ghép tên để có đủ khách mới và khách quay lại
  const customers = [
    ...CUSTOMERS,
    ...SURNAMES.flatMap((surname, i) =>
      GIVEN_NAMES.map((given, j) => [`${surname} ${given}`, `09000002${String(i * GIVEN_NAMES.length + j).padStart(2, "0")}`, CUSTOMERS[(i + j) % CUSTOMERS.length][2]])
    ),
  ];
  const orders: Prisma.OrderCreateManyInput[] = [];
  const orderItems: Prisma.OrderItemCreateManyInput[] = [];
  for (let n = 0; n < ORDER_COUNT; n++) {
    // Trải trên 24 tuần, càng gần đây càng dày: đủ số cho mọi kỳ trên trang tổng quan và kỳ liền trước
    const age = n === 0 ? 0 : ORDER_DAYS * ((n - random() * 0.8) / ORDER_COUNT) ** 1.25 * DAY;
    const createdAt = new Date(now - age - 5 * 60 * 1000);
    const status: OrderStatus =
      n < 4 ? "PENDING" : n < 7 ? "CONFIRMED" : random() < 0.06 ? "CANCELLED" : n < 12 ? "SHIPPING" : "COMPLETED";
    const paymentMethod: PaymentMethod = random() < 0.6 ? "COD" : "BANK";
    const [customerName, phone, address] = pick(customers);
    const orderId = randomUUID();
    let subtotal = 0;
    const chosen = Array.from(new Set([pick(products), ...(random() < 0.35 ? [pick(products)] : [])]));
    for (const p of chosen) {
      const rate = PROMOTIONS.find((x) => x.name === MODELS.find((m) => m.code === p.modelCode)!.sale)?.rate ?? 0;
      const unitPrice = Math.round((p.price * (100 - rate)) / 100 / 1000) * 1000;
      const quantity = random() < 0.2 ? 2 : 1;
      subtotal += unitPrice * quantity;
      orderItems.push({
        orderId, productId: p.id, name: p.name, colorName: colors.find((c) => c.id === p.colorId)!.name,
        sizeValue: pick(MODELS.find((m) => m.code === p.modelCode)!.sizes), image: p.avatarURL, unitPrice, quantity,
      });
    }
    const shippingFee = shippingFor(subtotal);
    orders.push({
      id: orderId, code: `WDDEMO${String(1000 + ORDER_COUNT - n)}`, status, paymentMethod,
      isPaid: status === "COMPLETED" || (paymentMethod === "BANK" && status !== "PENDING" && status !== "CANCELLED"),
      customerName, phone, address, subtotal, shippingFee, total: subtotal + shippingFee, createdAt,
    });
  }

  await prisma.$transaction(
    async (tx) => {
      await tx.order.deleteMany();
      await tx.product.deleteMany();
      await tx.category.deleteMany();
      await tx.gender.deleteMany();
      await tx.collection.deleteMany();
      await tx.promotion.deleteMany();
      await tx.style.deleteMany();
      await tx.brand.deleteMany();
      await tx.color.deleteMany();
      await tx.size.deleteMany();
      await tx.gender.createMany({ data: GENDERS.map((name) => ({ name })) });
      await tx.category.createMany({ data: categories });
      await tx.color.createMany({ data: colors.map(({ key, ...c }) => c) });
      await tx.brand.createMany({ data: brands });
      await tx.style.createMany({ data: styles });
      await tx.collection.createMany({ data: collections });
      await tx.promotion.createMany({ data: promotions });
      await tx.size.createMany({ data: Array.from(new Set([...KIDS, ...ADULT_WOMEN, ...ADULT_MEN])).map((value) => ({ value })) });
      await tx.product.createMany({ data: products });
      await tx.productItem.createMany({ data: items });
      await tx.productAndCollection.createMany({
        data: products.flatMap((p) =>
          MODELS.find((m) => m.code === p.modelCode)!.collections.map((name) => ({ productId: p.id, collectionId: collections.find((c) => c.name === name)!.id }))
        ),
      });
      await tx.order.createMany({ data: orders });
      await tx.orderItem.createMany({ data: orderItems });
    },
    { timeout: 45_000, maxWait: 10_000 }
  );
  return { products: products.length, orders: orders.length };
}
