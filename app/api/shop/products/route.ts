import { NextResponse } from "next/server";
import { getShopProducts, getSuggestions } from "@/lib/shop";

export const dynamic = "force-dynamic";

// ?suggest=a,b (gợi ý thêm cho giỏ đang có a, b)
// ?ids=a,b  (giỏ hàng, yêu thích)   hoặc   ?q=...  (gợi ý tìm kiếm, tối đa 6)
export const GET = async (req: Request) => {
  const params = new URL(req.url).searchParams;
  const ids = params.get("ids");
  const suggest = params.get("suggest");
  if (suggest) return NextResponse.json(await getSuggestions(suggest.split(",").slice(0, 60)));
  const q = params.get("q")?.slice(0, 80);
  if (ids) return NextResponse.json(await getShopProducts({ ids: ids.split(",").slice(0, 60) }));
  if (q?.trim()) return NextResponse.json(await getShopProducts({ search: q, take: 6 }));
  return NextResponse.json([]);
};
