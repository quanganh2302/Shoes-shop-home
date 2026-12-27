"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Heart, ShoppingCart, UserRound } from "lucide-react";
import MobileControl from "@/components/blocks/mobile-control";
import ShoppingCartContent from "@/components/blocks/shopping-cart";
import TopBar from "@/components/blocks/top-bar";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { cartCount, useCart, useHydrated, useWishlist } from "@/store/cart";
import { cn } from "@/lib/utils";
import SearchBox from "./search-box";

interface Props {
  categories: { id: string; name: string; slug: string; genderName: string }[];
  /** Mức giảm cao nhất đang chạy, 0 nếu không có */
  topDiscount: number;
}

const NAV: { label: string; href: string; gender?: string }[] = [
  { label: "Hàng mới về", href: "/hang-moi" },
  { label: "Nam", href: "/nam", gender: "Nam" },
  { label: "Nữ", href: "/nu", gender: "Nữ" },
  { label: "Trẻ em", href: "/tre-em", gender: "Trẻ em" },
  { label: "Phụ kiện", href: "/phu-kien", gender: "Phụ kiện" },
  { label: "Khuyến mãi", href: "/khuyen-mai" },
];

const Badge = ({ count }: { count: number }) =>
  count > 0 ? (
    <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 bg-primary text-white flex items-center justify-center text-[.7rem] font-futura rounded-full">
      {count}
    </span>
  ) : null;

const HeaderClient = ({ categories, topDiscount }: Props) => {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const lines = useCart((s) => s.lines);
  const cartOpen = useCart((s) => s.open);
  const setCartOpen = useCart((s) => s.setOpen);
  const wishCount = useWishlist((s) => s.ids.length);
  const [menu, setMenu] = useState<"closed" | "menu" | "search">("closed");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenu("closed");
    setCartOpen(false);
  }, [pathname, setCartOpen]);

  const items = hydrated ? cartCount(lines) : 0;
  const wishes = hydrated ? wishCount : 0;
  const close = () => setMenu("closed");
  const categoriesOf = (gender?: string) => categories.filter((c) => c.genderName === gender);

  return (
    <>
      {/* Giữ chỗ cho header cố định: thanh trên 40px + hàng menu 72px */}
      <div className="h-[112px]" />
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-40 transition-transform duration-300",
          scrolled && "-translate-y-10 shadow-navMobileCenter"
        )}
      >
        <TopBar topDiscount={topDiscount} />
        <div className="bg-background border-b border-borderLine">
          <div className="container h-[72px] flex items-center justify-center xl:justify-between gap-6">
            <Link href="/" className="font-logo text-4xl font-bold tracking-widest">Wonders</Link>
            <nav aria-label="Menu chính" className="hidden xl:flex items-center gap-5 2xl:gap-8 h-full">
              {NAV.map((item) => (
                <div key={item.href} className="group relative h-full flex items-center">
                  <Link
                    href={item.href}
                    onClick={(event) => event.currentTarget.blur()}
                    className={cn(
                      "flex items-center gap-1 font-futura text-lg font-semibold whitespace-nowrap hover:text-primary",
                      pathname === item.href && "text-primary"
                    )}
                  >
                    {item.label}
                    {categoriesOf(item.gender).length > 0 && <ChevronDown className="w-4 h-4" />}
                  </Link>
                  {categoriesOf(item.gender).length > 0 && (
                    <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity absolute top-full left-0 min-w-[230px] bg-background border border-borderLine shadow-navMobileCenter py-2">
                      {categoriesOf(item.gender).map((category) => (
                        <Link
                          key={category.id}
                          href={`/${category.slug}`}
                          onClick={(event) => event.currentTarget.blur()}
                          className="block px-4 py-2 font-futura text-sm hover:bg-primary-primary50"
                        >
                          {category.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
            <div className="hidden xl:flex items-center gap-5 2xl:gap-6">
              <SearchBox className="w-[180px] 2xl:w-[240px]" />
              <Link href="/wishlist" aria-label="Sản phẩm yêu thích" className="relative">
                <Heart className="w-6 h-6" />
                <Badge count={wishes} />
              </Link>
              <button type="button" aria-label="Giỏ hàng" className="relative" onClick={() => setCartOpen(true)}>
                <ShoppingCart className="w-6 h-6" />
                <Badge count={items} />
              </button>
              <Link href="/account" aria-label="Tài khoản">
                <UserRound className="w-6 h-6" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetContent className="p-0 sm:max-w-[640px] w-full overflow-auto">
          <ShoppingCartContent onChange={() => setCartOpen(false)} />
        </SheetContent>
      </Sheet>

      <MobileControl
        className="flex xl:hidden"
        open={menu !== "closed"}
        count={items}
        onChange={() => setMenu(menu === "closed" ? "menu" : "closed")}
        onSearch={() => setMenu("search")}
        onChangeCart={() => {
          close();
          setCartOpen(true);
        }}
      />

      {menu !== "closed" && (
        <div className="xl:hidden fixed inset-0 z-40 bg-background overflow-auto pb-40">
          <Link href="/" onClick={close} className="block py-6 text-center font-logo text-4xl font-bold tracking-widest">
            Wonders
          </Link>
          <SearchBox key={menu} autoFocus={menu === "search"} onDone={close} className="px-4 pb-4" />
          <nav aria-label="Menu di động">
            {NAV.map((item) => (
              <div key={item.href} className="border-b border-borderLine px-4 py-3">
                <Link href={item.href} onClick={close} className="block uppercase font-futura font-semibold text-2xl">
                  {item.label}
                </Link>
                {categoriesOf(item.gender).length > 0 && (
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
                    {categoriesOf(item.gender).map((category) => (
                      <Link key={category.id} href={`/${category.slug}`} onClick={close} className="font-futura text-sm text-gray py-1">
                        {category.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {[
              ["Tất cả sản phẩm", "/tat-ca"],
              [wishes ? `Yêu thích (${wishes})` : "Yêu thích", "/wishlist"],
              ["Tài khoản", "/account"],
              ["Tra cứu đơn hàng", "/order-lookup"],
              ["Tin tức", "/blogs"],
              ["Giới thiệu", "/about-us"],
            ].map(([label, href]) => (
              <Link key={href} href={href} onClick={close} className="block uppercase font-futura font-semibold text-base px-4 py-4 border-b border-borderLine">
                {label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
};

export default HeaderClient;
