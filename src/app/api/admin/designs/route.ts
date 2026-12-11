import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { createDesign, deleteDesign, updateDesign } from "@/lib/store";

function pick(body: Record<string, unknown>) {
  return {
    name: String(body.name || "تصميم جديد"),
    nameAr: String(body.nameAr || ""),
    category: String(body.category || "love"),
    description: String(body.description || ""),
    demoUrl: String(body.demoUrl || ""),
    password: String(body.password || ""),
    imageUrl: String(body.imageUrl || ""),
    price: Number(body.price) || 150,
    status: String(body.status || "available"),
    sortOrder: Number(body.sortOrder) || 1,
    theme: String(body.theme || "pink"),
    badge: String(body.badge || ""),
  };
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const row = await createDesign(pick(body));
  return NextResponse.json({ ok: true, design: row });
}

export async function PUT(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const id = Number(body.id);
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });
  const row = await updateDesign(id, pick(body));
  if (!row) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json({ ok: true, design: row });
}

export async function DELETE(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const id = Number(new URL(req.url).searchParams.get("id"));
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });
  await deleteDesign(id);
  return NextResponse.json({ ok: true });
}
