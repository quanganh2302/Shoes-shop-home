import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const GET = async () => {
  const session = await getSession();
  return NextResponse.json(session && { name: session.name, email: session.email, role: session.role });
};
