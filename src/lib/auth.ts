import { createHash, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "basma_admin";

export function adminPassword() {
  return process.env.ADMIN_PASSWORD || "basma2026";
}

export function adminToken() {
  return createHash("sha256").update(adminPassword() + "::basma-design::salt").digest("hex");
}

/** مقارنة بوقت ثابت عشان ما نسرّبش كلمة السر عبر فرق التوقيت */
export function passwordMatches(input: string) {
  const a = createHash("sha256").update(input).digest();
  const b = createHash("sha256").update(adminPassword()).digest();
  return timingSafeEqual(a, b);
}

export async function isAdmin() {
  const c = await cookies();
  const value = c.get(ADMIN_COOKIE)?.value;
  if (!value) return false;
  const expected = adminToken();
  if (value.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(value), Buffer.from(expected));
}
