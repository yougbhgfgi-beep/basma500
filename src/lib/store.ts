import { db, hasDatabase } from "@/db";
import { designs, settings, type Design, type DesignInsert } from "@/db/schema";
import { asc, eq } from "drizzle-orm";
import { DEFAULT_SETTINGS, SEED_DESIGNS, WHATSAPP_NUMBER } from "./content";
import { mutateLocal, readLocal } from "./local-store";

let seedPromise: Promise<void> | null = null;

function withPreviewImages(rows: Design[]): Design[] {
  return rows.map((row) => {
    if (row.imageUrl?.trim()) return row;
    const seed = SEED_DESIGNS.find((item) =>
      item.demoUrl === row.demoUrl || item.name === row.name || item.nameAr === row.nameAr
    );
    return seed?.imageUrl ? { ...row, imageUrl: seed.imageUrl } : row;
  });
}

async function doSeed() {
  if (!hasDatabase) return;
  const existing = await db.select().from(designs).limit(1);
  if (existing.length === 0) {
    for (const d of SEED_DESIGNS) await db.insert(designs).values(d);
  }
  const sRows = await db.select().from(settings);
  const keys = new Set(sRows.map((r) => r.key));
  for (const [k, v] of Object.entries(DEFAULT_SETTINGS)) {
    if (!keys.has(k)) await db.insert(settings).values({ key: k, value: v }).onConflictDoNothing();
  }
}

export function ensureSeed() {
  if (!hasDatabase) return Promise.resolve();
  if (!seedPromise) {
    seedPromise = doSeed().catch((e) => {
      seedPromise = null; // نعيد المحاولة في الطلب القادم
      console.error("ensureSeed failed", e);
    });
  }
  return seedPromise;
}

export async function getDesigns(includeHidden = false): Promise<Design[]> {
  if (!hasDatabase) {
    const rows = withPreviewImages([...readLocal().designs]).sort((a, b) => a.sortOrder - b.sortOrder || a.id - b.id);
    return includeHidden ? rows : rows.filter((r) => r.status !== "hidden");
  }
  await ensureSeed();
  try {
    const rows = withPreviewImages(await db.select().from(designs).orderBy(asc(designs.sortOrder), asc(designs.id)));
    return includeHidden ? rows : rows.filter((r) => r.status !== "hidden");
  } catch (e) {
    // قاعدة البيانات وقعت؟ منسيبش الموقع فاضي — نعرض بيانات المعاينة
    console.error("getDesigns failed", e);
    const rows = withPreviewImages([...readLocal().designs]).sort((a, b) => a.sortOrder - b.sortOrder || a.id - b.id);
    return includeHidden ? rows : rows.filter((r) => r.status !== "hidden");
  }
}

export async function getDesign(id: number): Promise<Design | null> {
  if (!hasDatabase) return readLocal().designs.find((d) => d.id === id) ?? null;
  const [row] = await db.select().from(designs).where(eq(designs.id, id));
  return row ?? null;
}

export async function createDesign(input: DesignInsert): Promise<Design> {
  if (!hasDatabase) {
    return mutateLocal((data) => {
      const row: Design = { ...input, id: data.nextId++, createdAt: null } as Design;
      data.designs.push(row);
      return row;
    });
  }
  await ensureSeed();
  const [row] = await db.insert(designs).values(input).returning();
  return row;
}

export async function updateDesign(id: number, input: DesignInsert): Promise<Design | null> {
  if (!hasDatabase) {
    return mutateLocal((data) => {
      const i = data.designs.findIndex((d) => d.id === id);
      if (i === -1) return null;
      data.designs[i] = { ...data.designs[i], ...input, id, createdAt: data.designs[i].createdAt };
      return data.designs[i];
    });
  }
  const [row] = await db.update(designs).set(input).where(eq(designs.id, id)).returning();
  return row ?? null;
}

export async function deleteDesign(id: number): Promise<void> {
  if (!hasDatabase) {
    mutateLocal((data) => {
      const i = data.designs.findIndex((d) => d.id === id);
      if (i !== -1) data.designs.splice(i, 1);
    });
    return;
  }
  await db.delete(designs).where(eq(designs.id, id));
}

export async function getSettings(): Promise<Record<string, string>> {
  if (!hasDatabase) return { ...DEFAULT_SETTINGS, ...readLocal().settings };
  await ensureSeed();
  const out: Record<string, string> = { ...DEFAULT_SETTINGS };
  try {
    const rows = await db.select().from(settings);
    for (const r of rows) out[r.key] = r.value;
  } catch {
    /* use defaults */
  }
  if (!out.whatsapp) out.whatsapp = WHATSAPP_NUMBER;
  return out;
}

export async function setSetting(key: string, value: string) {
  if (!hasDatabase) {
    mutateLocal((data) => {
      data.settings[key] = value;
    });
    return;
  }
  const existing = await db.select().from(settings).where(eq(settings.key, key));
  if (existing.length) await db.update(settings).set({ value, updatedAt: new Date() }).where(eq(settings.key, key));
  else await db.insert(settings).values({ key, value }).onConflictDoNothing();
}
