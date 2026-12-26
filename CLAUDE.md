# Wonders - web bán giày (demo của Kat Solutions)

Một app Next.js 14: trang bán hàng ở `/`, quản trị ở `/dashboard`, API ở `/api`. Bản demo cho khách xem, không vận hành thật.
Toàn bộ chữ hiển thị là **tiếng Việt**, tiền là **VNĐ**.

## Cấu trúc
- `app/(root)` + `components`, `store`: trang bán hàng (tông tím `primary`, font Montserrat = `font-futura`, logo = `font-logo`).
- `app/(admin)` + `admin/`: quản trị, phong cách Kat, layout và Tailwind config riêng. Hai bên không import component của nhau.
- `lib/shop.ts` đọc sản phẩm (server) · `lib/shop-types.ts` kiểu và nhãn dùng chung · `lib/orders.ts` đặt hàng, đổi trạng thái, tồn kho · `lib/auth.ts`, `lib/session.ts`, `middleware.ts` đăng nhập.
- `lib/home.ts` số liệu trang chủ (bán chạy, khuyến mãi sắp hết hạn, danh mục): lấy từ database, không viết số cứng, không bịa đánh giá hay lượt mua.
- `lib/demo-seed.ts` dữ liệu mẫu · `prisma/product-images.json` ảnh theo mẫu và màu.

- `lib/coupon.ts` quy tắc mã giảm giá (server luôn tính lại khi đặt) · `lib/reviews.ts` đánh giá: chỉ từ đơn đã hoàn thành, admin duyệt mới hiện · `OrderEvent` lưu giờ mỗi lần đơn đổi trạng thái.
- `public/data/wards.json` 34 tỉnh thành và phường xã (từ provinces.open-api.vn v2, tháng 12/2026).

## Quy tắc
- Trang bán hàng đọc dữ liệu trong server component qua `lib/shop.ts`; từ trình duyệt chỉ gọi `/api/shop/*` và `/api/auth/*` bằng `api()` trong `lib/http.ts`.
- Mọi API khác tự động chỉ dành cho ADMIN (middleware). Admin gọi bằng `@/admin/lib/axios`.
- App chạy dưới basePath `/demo/shoes`: dùng `Link`/`useRouter`; ảnh từ database hoặc `public/` phải qua `assetUrl()`; không viết `fetch("/api...")` hay `<a href="/...">` trực tiếp.
- Mỗi màu của một mẫu giày là một `Product`, nối nhau bằng `modelCode`. Tồn kho nằm ở `ProductItem` (theo size).
- Giá hiển thị là `finalPrice`; server luôn tính lại giá và tồn kho khi đặt.
- SEO nằm ở `lib/seo.ts`: trang công khai mới dùng `pageMetadata()` và thêm vào `app/sitemap.ts`; trang riêng tư dùng `robots: NO_INDEX`. Mặc định cả shop là noindex, mở bằng `SEO_INDEX=true` rồi build lại.
- Giỏ hàng, yêu thích nằm trong localStorage (`store/cart.ts`); kiểm tra `useHydrated()` trước khi vẽ số liệu từ đó.

## Chạy ở máy
`.env` theo `.env.example` → `npm install` → `npm run db:deploy` → `npm run db:seed` → `npm run dev`.
`db:seed` **xoá sản phẩm và đơn hàng đang có** rồi nạp lại dữ liệu mẫu.

- `vercel.json` rewrite `/demo/shoes.rsc` → `/demo/shoes/index.rsc`: khi đi qua proxy của Kat, Vercel gọi trang chủ bằng `.rsc` sai chỗ (404), làm link về trang chủ phải tải lại cả trang. Đổi slug demo thì sửa dòng này.
