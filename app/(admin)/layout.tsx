import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { ToasterProvider } from "@/providers/toast-provider";
import "./admin.css";

const inter = Inter({ subsets: ["latin", "vietnamese"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin", "vietnamese"], variable: "--font-manrope" });
export const metadata: Metadata = { title: "Wonders Admin", description: "Quản lý cửa hàng Wonders", robots: { index: false, follow: false } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body className={`${inter.variable} ${manrope.variable}`}><ToasterProvider />{children}</body></html>;
}
