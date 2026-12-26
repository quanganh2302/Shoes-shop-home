// Kiểu dữ liệu dùng chung giữa server và giao diện bán hàng.
export interface ShopVariant {
  id: string;
  href: string;
  colorName: string;
  colorValue: string;
  avatarURL: string;
}

export interface ShopProduct {
  id: string;
  href: string;
  name: string;
  description: string;
  modelCode: string | null;
  sku: string;
  images: string[];
  avatarURL: string;
  /** Giá gốc và giá sau khuyến mãi, VNĐ */
  price: number;
  finalPrice: number;
  /** Phần trăm giảm, 0 nếu không có khuyến mãi đang chạy */
  discount: number;
  /** Chương trình khuyến mãi đang chạy, null nếu không có */
  promotion: { name: string; endsAt: string } | null;
  category: { name: string; slug: string };
  gender: string;
  brand: string;
  style: string;
  color: { name: string; value: string };
  collections: string[];
  sizes: { size: string; stock: number }[];
  inStock: boolean;
  /** Số đôi đã bán của cả mẫu (mọi màu), trừ đơn huỷ */
  sold: number;
  /** Đánh giá đã duyệt của cả mẫu */
  rating: { average: number; count: number };
  isFeatured: boolean;
  createdAt: string;
  /** Mọi màu của mẫu giày này, gồm cả màu hiện tại */
  variants: ShopVariant[];
}

export type OrderStatusKey = "PENDING" | "CONFIRMED" | "SHIPPING" | "COMPLETED" | "CANCELLED";

export const ORDER_STATUS_LABEL: Record<OrderStatusKey, string> = {
  PENDING: "Chờ xác nhận",
  CONFIRMED: "Đã xác nhận",
  SHIPPING: "Đang giao",
  COMPLETED: "Hoàn thành",
  CANCELLED: "Đã huỷ",
};

export const PAYMENT_LABEL = {
  COD: "Thanh toán khi nhận hàng",
  BANK: "Chuyển khoản ngân hàng",
} as const;

export const FREE_SHIP_FROM = 1_000_000;
export const SHIPPING_FEE = 30_000;
export const shippingFor = (subtotal: number) => (subtotal >= FREE_SHIP_FROM ? 0 : SHIPPING_FEE);

export interface ShopOrder {
  id: string;
  code: string;
  status: OrderStatusKey;
  paymentMethod: keyof typeof PAYMENT_LABEL;
  isPaid: boolean;
  customerName: string;
  phone: string;
  email: string | null;
  address: string;
  note: string | null;
  subtotal: number;
  shippingFee: number;
  couponCode: string | null;
  discount: number;
  total: number;
  createdAt: string;
  /** Lần đổi trạng thái, cũ trước */
  events: { status: OrderStatusKey; createdAt: string }[];
  items: {
    id: string;
    productId: string | null;
    name: string;
    colorName: string;
    sizeValue: string;
    image: string;
    unitPrice: number;
    quantity: number;
    reviewed: boolean;
  }[];
}

export interface ShopReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
  bought: string;
  createdAt: string;
}

export interface ShopCoupon {
  code: string;
  description: string;
  minSubtotal: number;
}
