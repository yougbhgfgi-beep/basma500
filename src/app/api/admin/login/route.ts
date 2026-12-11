import { NextResponse } from "next/server";
import { passwordMatches, adminToken, ADMIN_COOKIE } from "@/lib/auth";

/** حد بسيط لمحاولات الدخول — 8 محاولات كل 10 دقايق لكل IP */
const attempts = new Map<string, { count: number; reset: number }>();
const WINDOW = 10 * 60 * 1000;
const MAX = 8;

function tooMany(key: string) {
  const now = Date.now();
  const a = attempts.get(key);
  if (!a || now > a.reset) {
    attempts.set(key, { count: 1, reset: now + WINDOW });
    return false;
  }
  a.count += 1;
  return a.count > MAX;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (tooMany(ip)) {
    return NextResponse.json({ ok: false, error: "محاولات كتير — استنى شوية وجرّب تاني" }, { status: 429 });
  }

  const { password } = await req.json().catch(() => ({ password: "" }));
  if (typeof password === "string" && passwordMatches(password)) {
    attempts.delete(ip);
    const res = NextResponse.json({ ok: true });
    res.cookies.set(ADMIN_COOKIE, adminToken(), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  }
  return NextResponse.json({ ok: false, error: "كلمة السر غلط" }, { status: 401 });
}
