import { NextResponse } from "next/server";
import { endSession } from "@/lib/auth";

export const POST = async () => {
  endSession();
  return NextResponse.json({ ok: true });
};
