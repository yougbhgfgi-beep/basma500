"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, LogOut, Save, Trash2, Plus, Eye, Check, Settings2, LayoutGrid, MessageCircle, Gift, AlertTriangle } from "lucide-react";
import type { Design } from "@/db/schema";
import { CATEGORIES, THEMES } from "@/lib/content";

export function LoginForm() {
  const router = useRouter();
  const [pwd, setPwd] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setErr("");
    const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pwd }) });
    setBusy(false);
    if (r.ok) router.refresh();
    else setErr("كلمة السر غلط — جرّب تاني");
  };
  return (
    <div className="min-h-screen grid place-items-center px-4 py-16 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(138,36,56,.3),transparent_55%)]" />
      <form onSubmit={submit} className="relative w-full max-w-md glass rounded-[28px] p-8 shadow-2xl text-center">
        <span className="mx-auto grid place-items-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#8a2438] to-[#0e4a38] border border-[#c9a86a]/60 text-[#ffeecf]"><Lock size={28} /></span>
        <h1 className="font-black text-2xl mt-5">لوحة تحكم <span className="font-display-en gold-text" dir="ltr">BASMA DESIGN</span></h1>
        <p className="text-white/65 text-sm mt-2 leading-relaxed">دخول الإدارة — عدّل التصميمات وكلمات السر والأسعار وواتساب من هنا، من غير ما تلمس الكود.</p>
        <input type="password" autoComplete="current-password" value={pwd} onChange={(e) => setPwd(e.target.value)} placeholder="كلمة سر الإدارة" className="mt-6 w-full rounded-full bg-black/30 border border-white/20 px-5 py-4 text-white placeholder:text-white/45 text-center font-bold focus:border-[#c9a86a] transition" />
        {err && <p role="alert" className="mt-3 text-[#ffb3c8] font-bold text-sm">{err}</p>}
        <button disabled={busy || !pwd} className="mt-5 w-full rounded-full bg-gradient-to-l from-[#e8cf9a] to-[#c9a86a] text-[#3a2007] font-black py-4 disabled:opacity-50 hover:scale-[1.02] active:scale-95 transition">{busy ? "جاري الدخول…" : "دخول لوحة التحكم 🔓"}</button>
        <Link href="/" className="inline-block mt-4 text-white/60 text-sm font-bold hover:text-white">← الرجوع للموقع</Link>
      </form>
    </div>
  );
}

const inputCls = "w-full rounded-xl bg-black/30 border border-white/15 px-3.5 py-2.5 text-white placeholder:text-white/35 text-sm font-semibold focus:border-[#c9a86a] transition";

function DesignEditor({ d, onSaved, onDeleted }: { d: Design; onSaved: () => void; onDeleted: () => void }) {
  const [f, setF] = useState({ ...d });
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f, v: string | number) => setF({ ...f, [k]: v });
  const save = async () => {
    setBusy(true); setMsg("");
    const r = await fetch("/api/admin/designs", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
    setBusy(false);
    if (r.ok) { setMsg("اتحفظ ✓"); onSaved(); setTimeout(() => setMsg(""), 2000); } else setMsg("حصلت مشكلة");
  };
  const del = async () => {
    if (!confirm(`حذف تصميم «${d.name}» نهائيًا؟`)) return;
    await fetch(`/api/admin/designs?id=${d.id}`, { method: "DELETE" });
    onDeleted();
  };
  return (
    <div className="glass rounded-[22px] p-5">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <p className="font-black text-lg"><span className="ltr font-display-en" dir="ltr">{d.name}</span> <span className="text-white/55 text-sm font-bold">#{d.id}</span></p>
        <div className="flex items-center gap-2">
          {msg && <span className="inline-flex items-center gap-1 text-[#7be2a3] font-bold text-sm"><Check size={15} />{msg}</span>}
          <span className={`text-xs font-extrabold rounded-full px-3 py-1.5 ${d.status === "hidden" ? "bg-white/10 text-white/60" : d.status === "coming" ? "bg-[#ffd166]/20 text-[#ffd166]" : "bg-[#1faa59]/25 text-[#7be2a3]"}`}>{d.status === "hidden" ? "مخفي" : d.status === "coming" ? "قريبًا" : "متاح"}</span>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
        <label className="text-xs font-bold text-white/60">اسم التصميم (EN)<input className={inputCls + " mt-1.5 ltr"} dir="ltr" value={f.name} onChange={(e) => set("name", e.target.value)} /></label>
        <label className="text-xs font-bold text-white/60">الاسم بالعربي<input className={inputCls + " mt-1.5"} value={f.nameAr} onChange={(e) => set("nameAr", e.target.value)} /></label>
        <label className="text-xs font-bold text-white/60">التصنيف
          <select className={inputCls + " mt-1.5"} value={f.category} onChange={(e) => set("category", e.target.value)}>
            {CATEGORIES.filter((c) => c.key !== "all").map((c) => <option key={c.key} value={c.key} className="text-black">{c.label}</option>)}
          </select></label>
        <label className="text-xs font-bold text-white/60">السعر (جنيه)<input type="number" className={inputCls + " mt-1.5"} value={f.price} onChange={(e) => set("price", Number(e.target.value))} /></label>
        <label className="text-xs font-bold text-white/60">كلمة سر التجريبية<input className={inputCls + " mt-1.5 ltr"} dir="ltr" value={f.password} onChange={(e) => set("password", e.target.value)} placeholder="love" /></label>
        <label className="text-xs font-bold text-white/60">الحالة
          <select className={inputCls + " mt-1.5"} value={f.status} onChange={(e) => set("status", e.target.value)}>
            <option value="available" className="text-black">متاح</option>
            <option value="coming" className="text-black">قريبًا</option>
            <option value="hidden" className="text-black">مخفي</option>
          </select></label>
        <label className="text-xs font-bold text-white/60 sm:col-span-2">رابط النسخة التجريبية<input className={inputCls + " mt-1.5 ltr"} dir="ltr" value={f.demoUrl} onChange={(e) => set("demoUrl", e.target.value)} placeholder="https://…" /></label>
        <label className="text-xs font-bold text-white/60 sm:col-span-3">صورة المعاينة (مسار مثل /previews/اسم.webp أو رابط صورة كامل)
          <div className="mt-1.5 flex items-center gap-3">
            {f.imageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={f.imageUrl} alt="" className="h-12 w-14 rounded-lg border border-white/15 object-cover object-top" />
            )}
            <input className={inputCls + " ltr"} dir="ltr" value={f.imageUrl} onChange={(e) => set("imageUrl", e.target.value)} placeholder="/previews/my-design.webp" />
          </div>
        </label>
        <label className="text-xs font-bold text-white/60">الترتيب<input type="number" className={inputCls + " mt-1.5"} value={f.sortOrder} onChange={(e) => set("sortOrder", Number(e.target.value))} /></label>
        <label className="text-xs font-bold text-white/60">خلفية بديلة (لو مفيش صورة)
          <select className={inputCls + " mt-1.5"} value={f.theme} onChange={(e) => set("theme", e.target.value)}>
            {Object.entries(THEMES).map(([k, v]) => <option key={k} value={k} className="text-black">{v.label}</option>)}
          </select></label>
        <label className="text-xs font-bold text-white/60 sm:col-span-3">الوصف<textarea rows={2} className={inputCls + " mt-1.5"} value={f.description} onChange={(e) => set("description", e.target.value)} /></label>
      </div>
      <div className="flex flex-wrap gap-2.5 mt-4">
        <button onClick={save} disabled={busy} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-[#e8cf9a] to-[#c9a86a] text-[#3a2007] font-extrabold px-6 py-3 text-sm hover:scale-[1.03] active:scale-95 transition disabled:opacity-50"><Save size={16} /> حفظ التعديلات</button>
        {d.demoUrl && <a href={d.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full glass font-bold px-5 py-3 text-sm hover:bg-white/15"><Eye size={16} /> فتح التجريبية</a>}
        <button onClick={del} className="inline-flex items-center gap-2 rounded-full bg-[#8a2438]/80 border border-[#ffb3c8]/30 text-white font-bold px-5 py-3 text-sm hover:bg-[#8a2438] active:scale-95 transition"><Trash2 size={16} /> حذف</button>
      </div>
    </div>
  );
}

export function AdminDashboard({ designs, settings }: { designs: Design[]; settings: Record<string, string> }) {
  const router = useRouter();
  const [s, setS] = useState(settings);
  const [msg, setMsg] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const set = (k: string, v: string) => setS({ ...s, [k]: v });
  const saveSettings = async () => {
    const r = await fetch("/api/admin/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(s) });
    setMsg(r.ok ? "اتحفظت الإعدادات ✓ — حدّث الموقع هتلاقيها متغيرة" : "حصلت مشكلة");
    setTimeout(() => setMsg(""), 2600);
  };
  const logout = async () => { await fetch("/api/admin/logout", { method: "POST" }); router.refresh(); };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-24 pb-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black">لوحة تحكم <span className="font-display-en gold-text" dir="ltr">BASMA DESIGN</span></h1>
          <p className="text-white/65 font-semibold mt-2">كل تعديل بتحفظه هنا بيظهر على الموقع فورًا — من غير تعديل كود.</p>
        </div>
        <div className="flex gap-2.5">
          <Link href="/" className="inline-flex items-center gap-2 rounded-full glass px-5 py-3 font-bold text-sm hover:bg-white/15"><Eye size={16} /> معاينة الموقع</Link>
          <button onClick={logout} className="inline-flex items-center gap-2 rounded-full bg-[#8a2438] px-5 py-3 font-bold text-sm hover:bg-[#a82c44] active:scale-95 transition"><LogOut size={16} /> خروج</button>
        </div>
      </div>

      {!s.whatsapp && (
        <div className="mt-6 flex items-start gap-3 rounded-2xl bg-[#ffd166]/12 border border-[#ffd166]/40 p-4 text-[#ffe9c4] font-semibold text-sm leading-relaxed">
          <AlertTriangle className="shrink-0 mt-0.5" size={19} />
          <span>رقم واتساب لسه مش مضاف — عميلك بيضغط زر واتساب وهيتفتح واتساب من غير رقم محدد. ضيف الرقم الدولي (مثال: 2010xxxxxxxx) في «إعدادات التواصل» تحت وحفظ.</span>
        </div>
      )}

      {/* Settings */}
      <section className="mt-8 glass rounded-[26px] p-6 sm:p-8">
        <h2 className="font-black text-xl flex items-center gap-2"><Settings2 className="text-[#e8cf9a]" /> إعدادات التواصل والأسعار</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
          <label className="text-xs font-bold text-white/60">رقم واتساب (دولي)<input className={inputCls + " mt-1.5 ltr"} dir="ltr" value={s.whatsapp || ""} onChange={(e) => set("whatsapp", e.target.value)} placeholder="2010xxxxxxxx" /></label>
          <label className="text-xs font-bold text-white/60">رابط TikTok<input className={inputCls + " mt-1.5 ltr"} dir="ltr" value={s.tiktok || ""} onChange={(e) => set("tiktok", e.target.value)} placeholder="https://tiktok.com/@…" /></label>
          <label className="text-xs font-bold text-white/60">رابط Instagram<input className={inputCls + " mt-1.5 ltr"} dir="ltr" value={s.instagram || ""} onChange={(e) => set("instagram", e.target.value)} placeholder="https://instagram.com/…" /></label>
          <label className="text-xs font-bold text-white/60">رابط Facebook<input className={inputCls + " mt-1.5 ltr"} dir="ltr" value={s.facebook || ""} onChange={(e) => set("facebook", e.target.value)} /></label>
          <label className="text-xs font-bold text-white/60">نص عرض (اختياري)<input className={inputCls + " mt-1.5"} value={s.offer_text || ""} onChange={(e) => set("offer_text", e.target.value)} placeholder="خصم الكريسماس…" /></label>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
          <div className="rounded-2xl bg-black/25 border border-white/10 p-4">
            <p className="font-extrabold flex items-center gap-2"><Gift size={17} className="text-[#e8cf9a]" /> الباقة الأساسية</p>
            <div className="grid grid-cols-2 gap-3 mt-3">
              <label className="text-xs font-bold text-white/60">العنوان<input className={inputCls + " mt-1.5"} value={s.basic_title || ""} onChange={(e) => set("basic_title", e.target.value)} /></label>
              <label className="text-xs font-bold text-white/60">السعر<input type="number" className={inputCls + " mt-1.5"} value={s.basic_price || ""} onChange={(e) => set("basic_price", e.target.value)} /></label>
            </div>
            <label className="text-xs font-bold text-white/60 block mt-3">المميزات (سطر لكل ميزة)<textarea rows={4} className={inputCls + " mt-1.5"} value={s.basic_features || ""} onChange={(e) => set("basic_features", e.target.value)} /></label>
          </div>
          <div className="rounded-2xl bg-black/25 border border-[#c9a86a]/35 p-4">
            <p className="font-extrabold flex items-center gap-2"><Gift size={17} className="text-[#e8cf9a]" /> الباقة المميزة</p>
            <div className="grid grid-cols-2 gap-3 mt-3">
              <label className="text-xs font-bold text-white/60">العنوان<input className={inputCls + " mt-1.5"} value={s.premium_title || ""} onChange={(e) => set("premium_title", e.target.value)} /></label>
              <label className="text-xs font-bold text-white/60">السعر<input type="number" className={inputCls + " mt-1.5"} value={s.premium_price || ""} onChange={(e) => set("premium_price", e.target.value)} /></label>
            </div>
            <label className="text-xs font-bold text-white/60 block mt-3">المميزات (سطر لكل ميزة)<textarea rows={4} className={inputCls + " mt-1.5"} value={s.premium_features || ""} onChange={(e) => set("premium_features", e.target.value)} /></label>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-[#8a2438]/30 to-[#c9a86a]/10 border border-[#c9a86a]/45 p-4">
            <p className="font-extrabold flex items-center gap-2"><Gift size={17} className="text-[#e8cf9a]" /> الباقة المتطورة</p>
            <div className="grid grid-cols-2 gap-3 mt-3">
              <label className="text-xs font-bold text-white/60">العنوان<input className={inputCls + " mt-1.5"} value={s.advanced_title || ""} onChange={(e) => set("advanced_title", e.target.value)} /></label>
              <label className="text-xs font-bold text-white/60">السعر<input type="number" className={inputCls + " mt-1.5"} value={s.advanced_price || ""} onChange={(e) => set("advanced_price", e.target.value)} /></label>
            </div>
            <label className="text-xs font-bold text-white/60 block mt-3">المميزات (سطر لكل ميزة)<textarea rows={4} className={inputCls + " mt-1.5"} value={s.advanced_features || ""} onChange={(e) => set("advanced_features", e.target.value)} /></label>
          </div>
        </div>
        <div className="flex items-center gap-3 mt-6 flex-wrap">
          <button onClick={saveSettings} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-[#1faa59] to-[#128c4a] text-white font-extrabold px-7 py-3.5 hover:scale-[1.03] active:scale-95 transition"><Save size={17} /> حفظ الإعدادات</button>
          {msg && <span className="font-bold text-[#7be2a3]">{msg}</span>}
        </div>
      </section>

      {/* Designs */}
      <section className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-black text-2xl flex items-center gap-2"><LayoutGrid className="text-[#e8cf9a]" /> التصميمات ({designs.length})</h2>
          <button onClick={() => setShowAdd(!showAdd)} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-[#8a2438] to-[#c94f6d] font-extrabold px-6 py-3 text-sm hover:scale-[1.03] active:scale-95 transition"><Plus size={17} /> إضافة تصميم جديد</button>
        </div>
        <p className="text-white/60 text-sm font-semibold mt-2 flex items-center gap-1.5"><MessageCircle size={15} /> الترتيب بيحدد ظهور البطاقات في المعرض — الرقم الأصغر بيظهر الأول.</p>

        {showAdd && (
          <div className="mt-5">
            <AddDesign onDone={() => { setShowAdd(false); router.refresh(); }} />
          </div>
        )}

        <div className="space-y-4 mt-6">
          {designs.map((d) => <DesignEditor key={d.id} d={d} onSaved={() => router.refresh()} onDeleted={() => router.refresh()} />)}
          {designs.length === 0 && <div className="glass rounded-3xl p-10 text-center font-bold text-white/70">لسه مفيش تصميمات — أضف أول تصميم من الزر فوق.</div>}
        </div>
      </section>
    </div>
  );
}

function AddDesign({ onDone }: { onDone: () => void }) {
  const [f, setF] = useState({ name: "", nameAr: "", category: "love", description: "", demoUrl: "", password: "love", imageUrl: "", price: 150, status: "available", sortOrder: 10, theme: "pink", badge: "" });
  const set = (k: string, v: string | number) => setF({ ...f, [k]: v });
  const [busy, setBusy] = useState(false);
  const submit = async () => {
    setBusy(true);
    await fetch("/api/admin/designs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
    setBusy(false); onDone();
  };
  return (
    <div className="glass rounded-[22px] p-5 border-[#c9a86a]/50">
      <p className="font-black text-lg">تصميم جديد 🎁</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
        <label className="text-xs font-bold text-white/60">الاسم (EN)<input className={inputCls + " mt-1.5 ltr"} dir="ltr" value={f.name} onChange={(e) => set("name", e.target.value)} placeholder="My Love Gift" /></label>
        <label className="text-xs font-bold text-white/60">الاسم بالعربي<input className={inputCls + " mt-1.5"} value={f.nameAr} onChange={(e) => set("nameAr", e.target.value)} /></label>
        <label className="text-xs font-bold text-white/60">التصنيف<select className={inputCls + " mt-1.5"} value={f.category} onChange={(e) => set("category", e.target.value)}>{CATEGORIES.filter((c) => c.key !== "all").map((c) => <option key={c.key} value={c.key} className="text-black">{c.label}</option>)}</select></label>
        <label className="text-xs font-bold text-white/60">رابط التجريبية<input className={inputCls + " mt-1.5 ltr"} dir="ltr" value={f.demoUrl} onChange={(e) => set("demoUrl", e.target.value)} placeholder="https://…" /></label>
        <label className="text-xs font-bold text-white/60">رابط صورة المعاينة<input className={inputCls + " mt-1.5 ltr"} dir="ltr" value={f.imageUrl} onChange={(e) => set("imageUrl", e.target.value)} placeholder="/previews/x.webp أو https://…" /></label>
        <label className="text-xs font-bold text-white/60">كلمة السر<input className={inputCls + " mt-1.5 ltr"} dir="ltr" value={f.password} onChange={(e) => set("password", e.target.value)} /></label>
        <label className="text-xs font-bold text-white/60">السعر<input type="number" className={inputCls + " mt-1.5"} value={f.price} onChange={(e) => set("price", Number(e.target.value))} /></label>
        <label className="text-xs font-bold text-white/60">الحالة<select className={inputCls + " mt-1.5"} value={f.status} onChange={(e) => set("status", e.target.value)}><option value="available" className="text-black">متاح</option><option value="coming" className="text-black">قريبًا</option><option value="hidden" className="text-black">مخفي</option></select></label>
        <label className="text-xs font-bold text-white/60">الترتيب<input type="number" className={inputCls + " mt-1.5"} value={f.sortOrder} onChange={(e) => set("sortOrder", Number(e.target.value))} /></label>
        <label className="text-xs font-bold text-white/60">ثيم المعاينة<select className={inputCls + " mt-1.5"} value={f.theme} onChange={(e) => set("theme", e.target.value)}>{Object.entries(THEMES).map(([k, v]) => <option key={k} value={k} className="text-black">{v.label}</option>)}</select></label>
        <label className="text-xs font-bold text-white/60 sm:col-span-3">الوصف<textarea rows={2} className={inputCls + " mt-1.5"} value={f.description} onChange={(e) => set("description", e.target.value)} /></label>
      </div>
      <button onClick={submit} disabled={busy || !f.name} className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-[#1faa59] to-[#128c4a] text-white font-extrabold px-7 py-3.5 text-sm disabled:opacity-50 hover:scale-[1.03] active:scale-95 transition"><Plus size={17} /> {busy ? "جاري الإضافة…" : "إضافة التصميم للمعرض"}</button>
    </div>
  );
}
