import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

// Mặc định khoá: mọi /api ngoài /api/shop và /api/auth, cùng toàn bộ /dashboard, chỉ dành cho ADMIN.
export async function middleware(request: NextRequest) {
  const session = await verifySession(request.cookies.get(SESSION_COOKIE)?.value);
  if (session?.role === "ADMIN") return NextResponse.next();

  if (request.nextUrl.pathname.startsWith("/api/")) {
    return new NextResponse("Unauthorized", { status: 401 });
  }
  const url = request.nextUrl.clone();
  url.pathname = "/api/auth/to-sign-in";
  url.search = "";
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/dashboard/:path*", "/api/((?!shop/|auth/).*)"],
};
