// Dữ liệu mẫu cho bản demo. Chạy bằng "npm run db:seed" hoặc nút khôi phục trong admin.
// CẢNH BÁO: xoá toàn bộ sản phẩm và đơn hàng đang có, giữ nguyên tài khoản.
import { randomUUID } from "crypto";
import type { OrderStatus, PaymentMethod, Prisma, PrismaClient } from "@prisma/client";
import productImages from "../prisma/product-images.json";
import { slugify } from "./format";
import { ACCESSORIES, ONE_SIZE, shippingFor } from "./shop-types";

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
  bac: { name: "Bạc", value: "#c4c7cc" },
};

const GENDERS = ["Nam", "Nữ", "Trẻ em", ACCESSORIES];
const BRANDS = ["Wonders", "Nordstep", "Velora"];
const STYLES = ["Chạy bộ", "Sneaker", "Dã ngoại", "Boot", "Slip-on", "Sandal", "Búp bê", "Tất", "Túi & balo", "Bình nước", "Chăm sóc giày"];
const COLLECTIONS = ["Hàng mới về", "Bán chạy", "Êm chân mỗi ngày"];
const ADULT_MEN = ["39", "40", "41", "42", "43", "44"];
const ADULT_WOMEN = ["35", "36", "37", "38", "39", "40"];
const SOCKS = ["35-38", "39-42"];
const KIDS = ["28", "29", "30", "31", "32", "33"];

const categoryOf = (m: { style: string; gender: string }) => (m.gender === ACCESSORIES ? m.style : `Giày ${m.style.toLowerCase()} ${m.gender}`);

const MODELS = [
  { code: "aero-run", name: "Aero Run", gender: "Nam", style: "Chạy bộ", brand: "Nordstep", price: 1690000, sizes: ADULT_MEN, sale: "Ưu đãi chạy bộ", featured: true, collections: ["Hàng mới về", "Bán chạy"], description: "Giày chạy bộ nhẹ với thân lưới thoáng khí và đế đệm đàn hồi. Phù hợp chạy hằng ngày và đi bộ đường dài." },
  { code: "cloud-step", name: "Cloud Step", gender: "Nữ", style: "Sneaker", brand: "Velora", price: 1490000, sizes: ADULT_WOMEN, sale: null, featured: true, collections: ["Hàng mới về", "Êm chân mỗi ngày"], description: "Sneaker da trơn với đế dày êm chân, dây trắng nổi trên thân giày. Dễ phối với quần tây, váy dài hay đồ thể thao." },
  { code: "denim-jump", name: "Denim Jump", gender: "Trẻ em", style: "Sneaker", brand: "Wonders", price: 720000, sizes: KIDS, sale: null, featured: true, collections: ["Hàng mới về"], description: "Sneaker vải denim chỉ nổi cho bé, có quai dán để tự mang nhanh. Mũi giày bọc cao su, dễ lau sạch sau giờ chơi." },
  { code: "rib-socks", name: "Rib Socks", gender: ACCESSORIES, style: "Tất", brand: "Wonders", price: 89000, sizes: SOCKS, sale: null, featured: false, collections: ["Bán chạy"], description: "Tất dệt gân cổ lửng, sợi cotton pha co giãn, ôm chân mà không hằn. Đi êm với cả sneaker lẫn boot." },
  { code: "street-low", name: "Street Low", gender: "Nam", style: "Sneaker", brand: "Wonders", price: 1290000, sizes: ADULT_MEN, sale: null, featured: true, collections: ["Bán chạy"], description: "Sneaker cổ thấp dáng gọn, dễ phối với quần jean hay kaki. Lót trong êm và tháo rời được để vệ sinh." },
  { code: "ridge-boot", name: "Ridge Boot", gender: "Nam", style: "Boot", brand: "Nordstep", price: 2390000, sizes: ADULT_MEN, sale: null, featured: true, collections: ["Hàng mới về"], description: "Boot da lộn cổ lửng, cổ giày lót êm và đế răng cưa bám chắc. Khoen kim loại giúp siết dây nhanh, hợp ngày mưa và những chuyến đi xa." },
  { code: "shiny-mary", name: "Shiny Mary", gender: "Trẻ em", style: "Búp bê", brand: "Velora", price: 650000, sizes: KIDS, sale: null, featured: false, collections: ["Hàng mới về"], description: "Giày búp bê ánh kim cho bé gái, hai quai cài khoá giữ chân chắc. Mũi tròn rộng, hợp với váy trong những dịp đặc biệt." },
  { code: "daily-tote", name: "Daily Tote", gender: ACCESSORIES, style: "Túi & balo", brand: "Velora", price: 249000, sizes: [ONE_SIZE], sale: null, featured: false, collections: ["Hàng mới về"], description: "Túi vải canvas dày, đủ chỗ cho một hộp giày hoặc laptop 14 inch. Quai dài đeo vai thoải mái, gấp gọn được." },
  { code: "trail-peak", name: "Trail Peak", gender: "Nam", style: "Dã ngoại", brand: "Nordstep", price: 2190000, sizes: ADULT_MEN, sale: null, featured: false, collections: ["Hàng mới về"], description: "Đế gai bám tốt trên đất và đá ướt, mũi giày gia cố chống va đập. Dành cho leo núi và những chuyến đi dài ngày." },
  { code: "luna-walk", name: "Luna Walk", gender: "Nữ", style: "Sneaker", brand: "Velora", price: 1190000, sizes: ADULT_WOMEN, sale: "Cuối mùa", featured: true, collections: ["Êm chân mỗi ngày", "Bán chạy"], description: "Kiểu dáng thanh thoát với đế cao vừa phải, đi cả ngày vẫn êm. Hợp với cả váy và quần ống rộng." },
  { code: "canvas-low", name: "Canvas Low", gender: "Nam", style: "Sneaker", brand: "Wonders", price: 890000, sizes: ADULT_MEN, sale: "Cuối mùa", featured: false, collections: ["Bán chạy"], description: "Giày vải cổ thấp mũi cao su, chỉ may nổi tương phản. Nhẹ, thoáng và hợp với mọi kiểu quần hằng ngày." },
  { code: "cozy-boot", name: "Cozy Boot", gender: "Nữ", style: "Boot", brand: "Velora", price: 1890000, sizes: ADULT_WOMEN, sale: null, featured: true, collections: ["Êm chân mỗi ngày"], description: "Boot cổ ngắn da lộn, lót lông mềm giữ ấm cho ngày lạnh. Không dây, xỏ chân là đi được ngay." },
  { code: "steel-bottle", name: "Steel Bottle", gender: ACCESSORIES, style: "Bình nước", brand: "Nordstep", price: 359000, sizes: [ONE_SIZE], sale: null, featured: false, collections: ["Bán chạy"], description: "Bình thép không gỉ hai lớp, giữ lạnh cả buổi tập. Nắp gỗ có vòng xách, móc vừa balo." },
  { code: "breeze-run", name: "Breeze Run", gender: "Nữ", style: "Chạy bộ", brand: "Nordstep", price: 1590000, sizes: ADULT_WOMEN, sale: "Ưu đãi chạy bộ", featured: true, collections: ["Hàng mới về"], description: "Thân giày ôm chân, đệm gót dày giúp giảm chấn khi tiếp đất. Lựa chọn tốt cho người mới bắt đầu chạy." },
  { code: "court-classic", name: "Court Classic", gender: "Nữ", style: "Sneaker", brand: "Wonders", price: 1390000, sizes: ADULT_WOMEN, sale: null, featured: false, collections: ["Êm chân mỗi ngày"], description: "Lấy cảm hứng từ giày quần vợt cổ điển, đường may gọn và đế cao su bền. Dễ lau chùi sau mỗi lần sử dụng." },
  { code: "little-oak", name: "Little Oak", gender: "Trẻ em", style: "Boot", brand: "Nordstep", price: 850000, sizes: KIDS, sale: null, featured: false, collections: ["Êm chân mỗi ngày"], description: "Boot da cổ thấp cho bé, da mềm và dây buộc to bản dễ thắt. Đế thấp, uốn cong theo bước chân." },
  { code: "easy-slip", name: "Easy Slip", gender: "Nam", style: "Slip-on", brand: "Wonders", price: 790000, sizes: ADULT_MEN, sale: null, featured: false, collections: ["Êm chân mỗi ngày"], description: "Giày lười vải lưới thoáng khí, không cần buộc dây. Đế cao su trắng nhẹ, tiện cho ngày hè và những chuyến đi ngắn." },
  { code: "cross-slide", name: "Cross Slide", gender: "Nữ", style: "Sandal", brand: "Velora", price: 690000, sizes: ADULT_WOMEN, sale: "Cuối mùa", featured: false, collections: ["Hàng mới về"], description: "Sandal quai lưới đan chéo, viền da mảnh và mũi vuông. Đế bằng dễ đi, hợp với váy và quần ống rộng mùa hè." },
  { code: "bow-ballet", name: "Bow Ballet", gender: "Trẻ em", style: "Búp bê", brand: "Velora", price: 590000, sizes: KIDS, sale: null, featured: false, collections: ["Bán chạy"], description: "Giày búp bê bóng nhẹ gắn nơ lớn, quai ngang giữ chân cho bé. Dễ phối với váy khi đi tiệc hay đi chụp ảnh." },
  { code: "mini-jump", name: "Mini Jump", gender: "Trẻ em", style: "Sneaker", brand: "Wonders", price: 690000, sizes: KIDS, sale: "Cuối mùa", featured: true, collections: ["Bán chạy"], description: "Sneaker cổ cao hoạ tiết kẻ caro cho bé, vải mềm và mũi giày bọc cao su bền. Dây buộc bản to, dễ tập xỏ và thắt." },
  { code: "kiddo-flex", name: "Kiddo Flex", gender: "Trẻ em", style: "Sneaker", brand: "Velora", price: 790000, sizes: KIDS, sale: null, featured: false, collections: ["Hàng mới về"], description: "Giày quai ngang bằng vải mềm cho bé, dễ xỏ và dễ tháo. Đế phẳng chống trượt, hợp cho những ngày đi học và đi chơi." },
  { code: "city-messenger", name: "City Messenger", gender: ACCESSORIES, style: "Túi & balo", brand: "Wonders", price: 1290000, sizes: [ONE_SIZE], sale: "Cuối mùa", featured: false, collections: ["Bán chạy"], description: "Túi đeo chéo da có nắp gập, hai khoá vòng kim loại và dây đeo chỉnh được. Hợp đi làm và đi chơi cuối tuần." },
  { code: "trail-pack", name: "Trail Pack", gender: ACCESSORIES, style: "Túi & balo", brand: "Nordstep", price: 2490000, sizes: [ONE_SIZE], sale: null, featured: false, collections: ["Hàng mới về"], description: "Balo canvas phối da cho chuyến đi dài, nhiều ngăn ngoài và dây rút bên hông. Có chỗ cài áo mưa, bình nước." },
  { code: "care-brush", name: "Care Brush", gender: ACCESSORIES, style: "Chăm sóc giày", brand: "Wonders", price: 159000, sizes: [ONE_SIZE], sale: null, featured: false, collections: ["Êm chân mỗi ngày"], description: "Bàn chải lông mềm cán gỗ, chải bụi và đánh bóng cho giày da, da lộn. Nên dùng sau mỗi lần đi mưa." },
];
// Một chương trình sắp hết để trang chủ có đồng hồ đếm ngược, một chương trình dài để shop luôn có hàng giảm giá
const PROMOTIONS = [
  { name: "Ưu đãi chạy bộ", description: "Giảm 20% giày chạy bộ", rate: 20, days: 365 },
  { name: "Cuối mùa", description: "Giảm 30% mẫu cuối mùa", rate: 30, days: 10 },
];

const COUPONS: Omit<Prisma.CouponCreateManyInput, "startDate" | "endDate">[] = [
  { code: "WONDERS10", description: "Giảm 10%, tối đa 200.000 ₫", kind: "PERCENT", value: 10, maxDiscount: 200000, minSubtotal: 500000 },
  { code: "GIAM100K", description: "Giảm 100.000 ₫", kind: "FIXED", value: 100000, minSubtotal: 1500000, usageLimit: 100 },
];

const STEPS: OrderStatus[] = ["PENDING", "CONFIRMED", "SHIPPING", "COMPLETED"];

// Nội dung minh hoạ, gắn với các đơn mẫu đã hoàn thành
const SAMPLE_REVIEWS: [number, string][] = [
  [5, "Giày đúng như hình, đi vừa chân. Đóng gói cẩn thận."],
  [5, "Đế êm, đi cả ngày không mỏi. Sẽ mua thêm màu khác."],
  [5, "Giao nhanh, màu ngoài đẹp hơn trong ảnh."],
  [4, "Giày đẹp, form hơi ôm. Chân bè nên lấy lên một size."],
  [4, "Chất lượng tốt so với giá. Dây giày hơi dài."],
  [4, "Đi êm, dễ phối đồ. Hộp bị móp một góc khi giao."],
  [3, "Giày ổn nhưng giao chậm hơn dự kiến một ngày."],
  [5, "Mua tặng người nhà, ai cũng khen đẹp."],
  [5, "Shop tư vấn size chuẩn, đi vừa ngay từ lần đầu."],
  [5, "Đường may gọn, không có mùi keo."],
  [4, "Nhẹ chân, thoáng. Mấy ngày đầu hơi cứng ở gót."],
  [4, "Màu dễ phối, mang đi làm cũng hợp."],
  [3, "Đi được nhưng lót giày hơi mỏng."],
  [5, "Đã mua đôi thứ hai, vẫn hài lòng."],
  [5, "Đế bám tốt, trời mưa đi không trơn."],
  [4, "Đúng mô tả. Mong có thêm màu mới."],
];

const ACCESSORY_REVIEWS: [number, string][] = [
  [5, "Hàng đúng mô tả, dùng thích."],
  [5, "Chất liệu chắc chắn, hoàn thiện kỹ."],
  [4, "Đẹp, màu ngoài đậm hơn ảnh một chút."],
  [5, "Mua kèm giày được miễn phí giao, tiện."],
  [4, "Dùng tốt, giao nhanh."],
  [5, "Gọn, đẹp, sẽ mua thêm làm quà."],
  [3, "Tạm ổn so với giá."],
  [5, "Dùng hai tuần vẫn như mới."],
  [4, "Đóng gói kỹ, đúng màu đã chọn."],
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
const ORDER_COUNT = 320;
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
  const categories = Array.from(new Set(MODELS.map((m) => `${categoryOf(m)}|${m.gender}`))).map((entry) => {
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
        categoryId: categories.find((c) => c.name === categoryOf(m))!.id,
        brandId: brands.find((b) => b.name === m.brand)!.id,
        styleId: styles.find((s) => s.name === m.style)!.id,
        colorId: colors.find((c) => c.key === color)!.id,
        promotionId: promotions.find((p) => p.name === m.sale)?.id ?? null,
      }),
    }))
  );
  const isAccessory = (p: { modelCode: string }) => MODELS.find((m) => m.code === p.modelCode)!.gender === ACCESSORIES;
  const shoes = products.filter((p) => !isAccessory(p));
  const extras = products.filter(isAccessory);
  const items = products.flatMap((p) =>
    MODELS.find((m) => m.code === p.modelCode)!.sizes.map((sizeValue) => {
      const roll = random();
      // Khoảng 10% size hết hàng, 15% sắp hết để demo đủ các trạng thái; hàng một cỡ luôn còn
      return { productId: p.id, sizeValue, qty_in_stoke: roll < 0.1 && sizeValue !== ONE_SIZE ? 0 : roll < 0.25 ? 1 + Math.floor(random() * 3) : 8 + Math.floor(random() * 20) };
    })
  );

  // 7 khách có địa chỉ riêng, cộng thêm khách ghép tên để có đủ khách mới và khách quay lại
  const customers = [
    ...CUSTOMERS,
    ...SURNAMES.flatMap((surname, i) =>
      GIVEN_NAMES.map((given, j) => [`${surname} ${given}`, `09000002${String(i * GIVEN_NAMES.length + j).padStart(2, "0")}`, CUSTOMERS[(i + j) % CUSTOMERS.length][2]])
    ),
  ];
  // Bộ số riêng để không làm đổi các con số doanh thu đang có
  const extra = makeRandom(11);
  const events: Prisma.OrderEventCreateManyInput[] = [];
  const reviews: Prisma.ReviewCreateManyInput[] = [];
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
    const chosen = Array.from(new Set([pick(shoes), ...(random() < 0.2 ? [pick(shoes)] : []), ...(random() < 0.4 ? [pick(extras)] : [])]));
    for (const p of chosen) {
      const rate = PROMOTIONS.find((x) => x.name === MODELS.find((m) => m.code === p.modelCode)!.sale)?.rate ?? 0;
      const unitPrice = Math.round((p.price * (100 - rate)) / 100 / 1000) * 1000;
      const quantity = random() < 0.2 ? 2 : 1;
      subtotal += unitPrice * quantity;
      const itemId = randomUUID();
      const reviewedAt = createdAt.getTime() + (4 + extra() * 5) * DAY;
      if (status === "COMPLETED" && reviewedAt < now && extra() < 0.3) {
        // Bước 5 không chia hết độ dài hai danh sách (16 và 9): một mẫu không lặp câu cho tới khi dùng hết
        const told = reviews.filter((r) => products.find((x) => x.id === r.productId)!.modelCode === p.modelCode).length;
        const samples = isAccessory(p) ? ACCESSORY_REVIEWS : SAMPLE_REVIEWS;
        const sample = samples[(told * 5 + MODELS.findIndex((m) => m.code === p.modelCode) * 3) % samples.length];
        reviews.push({
          productId: p.id, orderItemId: itemId, rating: sample[0], comment: sample[1], createdAt: new Date(reviewedAt),
          // Để vài đánh giá mới nhất chờ duyệt cho phần demo trong admin
          status: reviews.length < 3 ? "PENDING" : "APPROVED",
        });
      }
      orderItems.push({
        id: itemId, orderId, productId: p.id, name: p.name, colorName: colors.find((c) => c.id === p.colorId)!.name,
        sizeValue: pick(MODELS.find((m) => m.code === p.modelCode)!.sizes), image: p.avatarURL, unitPrice, quantity,
      });
    }
    const passed: OrderStatus[] =
      status === "CANCELLED" ? ["PENDING", "CANCELLED"] : STEPS.slice(0, STEPS.indexOf(status) + 1);
    passed.forEach((s, i) => {
      // Đơn mới thì các bước dồn trong khoảng thời gian đã có, không vượt quá hiện tại
      const at = createdAt.getTime() + Math.min([0, 0.15, 1, 3][i] * DAY, ((now - createdAt.getTime()) * i) / passed.length);
      events.push({ orderId, status: s, createdAt: new Date(at) });
    });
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
      await tx.coupon.deleteMany();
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
      await tx.size.createMany({ data: Array.from(new Set(MODELS.flatMap((m) => m.sizes))).map((value) => ({ value })) });
      await tx.product.createMany({ data: products });
      await tx.productItem.createMany({ data: items });
      await tx.productAndCollection.createMany({
        data: products.flatMap((p) =>
          MODELS.find((m) => m.code === p.modelCode)!.collections.map((name) => ({ productId: p.id, collectionId: collections.find((c) => c.name === name)!.id }))
        ),
      });
      await tx.order.createMany({ data: orders });
      await tx.orderItem.createMany({ data: orderItems });
      await tx.orderEvent.createMany({ data: events });
      await tx.review.createMany({ data: reviews });
      await tx.coupon.createMany({
        data: COUPONS.map((c) => ({ ...c, startDate: new Date(now - DAY), endDate: new Date(now + 365 * DAY) })),
      });
    },
    { timeout: 45_000, maxWait: 10_000 }
  );
  return { products: products.length, orders: orders.length };
}
