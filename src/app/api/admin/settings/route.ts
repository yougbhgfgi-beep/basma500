import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { setSetting, ensureSeed } from "@/lib/store";

const ALLOWED = ["whatsapp", "tiktok", "instagram", "facebook", "basic_price", "premium_price", "basic_title", "premium_title", "basic_features", "premium_features", "offer_text"];

export async function PUT(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  await ensureSeed();
  const body = await req.json().catch(() => ({}));
  for (const k of ALLOWED) {
    if (typeof body[k] === "string") await setSetting(k, body[k]);
  }
  return NextResponse.json({ ok: true });
}
