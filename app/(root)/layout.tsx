import type { Metadata } from "next";
// import "../public/fonts/fonts.css"
import { Montserrat } from "next/font/google";
import "../globals.css";
import Heading from "@/components/sections/heading";
import Footer from "@/components/sections/footer";
import CopyRight from "@/components/sections/copy-right";
import TextDrop from "@/components/sections/text-drop";

import Futura from "@/lib/customFonts";
import { NO_INDEX } from "@/lib/seo";
import { ToasterProvider } from "@/providers/toast-provider";

// Futura không có đủ dấu tiếng Việt nên chỉ dùng cho logo (font-logo).
const montserrat = Montserrat({ subsets: ["latin", "vietnamese"], variable: "--font-montserrat" });

export const metadata: Metadata = {
  title: "Wonders Shop",
  description: "Wonders - giày thể thao và sneaker cho nam, nữ và trẻ em",
  // Bản demo mặc định không cho Google index; đặt SEO_INDEX=true rồi build lại để mở.
  robots: process.env.SEO_INDEX === "true" ? undefined : NO_INDEX,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        // className={inter.className}
        className={`${Futura.variable} ${montserrat.variable} font-futura`}
      >
        <ToasterProvider />
        <Heading />
        {children}
        <TextDrop />
        <Footer />
        <CopyRight />
      </body>
    </html>
  );
}
