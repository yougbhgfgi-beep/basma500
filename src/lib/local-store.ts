import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import type { Design } from "@/db/schema";
import { DEFAULT_SETTINGS, SEED_DESIGNS } from "./content";

/**
 * وضع المعاينة المحلي (من غير DATABASE_URL).
 * بنخزّن البيانات في ملف JSON صغير عشان التعديلات تفضل بعد إعادة التشغيل
 * وتكون مشتركة بين كل مسارات الـ API وصفحات الموقع.
 */
export type LocalData = {
  designs: Design[];
  settings: Record<string, string>;
  nextId: number;
};

const file = join(process.cwd(), ".data", "content.json");

function seed(): LocalData {
  const designs: Design[] = SEED_DESIGNS.map((d, i) => ({ ...d, id: i + 1, createdAt: null }));
  return { designs, settings: { ...DEFAULT_SETTINGS }, nextId: designs.length + 1 };
}

export function readLocal(): LocalData {
  try {
    const parsed = JSON.parse(readFileSync(file, "utf8")) as Partial<LocalData>;
    if (!Array.isArray(parsed.designs) || !parsed.settings || typeof parsed.settings !== "object") return seed();
    const designs = parsed.designs as Design[];
    const nextId = Math.max(Number(parsed.nextId) || 1, ...designs.map((d) => d.id + 1), 1);
    return { designs, settings: { ...DEFAULT_SETTINGS, ...parsed.settings }, nextId };
  } catch {
    return seed();
  }
}

export function writeLocal(data: LocalData) {
  try {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, JSON.stringify(data, null, 2), "utf8");
  } catch (e) {
    // ممكن يحصل في بيئة read-only — التعديل يفضل شغّال في الذاكرة للطلب الحالي
    console.error("local store write failed", e);
  }
}

export function mutateLocal<T>(fn: (data: LocalData) => T): T {
  const data = readLocal();
  const result = fn(data);
  writeLocal(data);
  return result;
}
