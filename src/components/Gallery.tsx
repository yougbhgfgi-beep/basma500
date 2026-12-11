"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpLeft, Check, Clock, Copy, Eye, Lock, MessageCircle } from "lucide-react";
import type { Design } from "@/db/schema";
import { CATEGORIES, categoryLabel, orderMessage, waLink } from "@/lib/content";

function Preview({ d }: { d: Design }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const configuredSrc = d.imageUrl?.trim() || "";
  const mainSrc = configuredSrc.endsWith(".svg")
    ? configuredSrc.replace(".svg", ".png")
    : configuredSrc || "/previews/default.svg";
  const src = failedSrc === mainSrc ? "/previews/default.svg" : mainSrc;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={`معاينة تصميم ${d.name}`} width={900} height={750} loading="lazy" decoding="async"
      onError={() => setFailedSrc(mainSrc)}
      className="h-full w-full object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]" />
  );
}

function DesignCard({ d, whatsapp, index }: { d: Design; whatsapp: string; index: number }) {
  const [copied, setCopied] = useState(false);
  const coming = d.status === "coming";
  const unavailable = coming || !d.demoUrl?.trim();

  const copy = async () => {
    try { await navigator.clipboard.writeText(d.password); }
    catch {
      const ta = document.createElement("textarea");
      ta.value = d.password; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.6, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -8 }}
      className="group card-shine flex flex-col rounded-[28px] border border-gold/15 bg-[#0a2c23]/70 shadow-[0_24px_60px_-28px_rgba(0,0,0,.8)] transition-[border-color,box-shadow] duration-500 hover:border-gold/55 hover:shadow-[0_40px_80px_-30px_rgba(201,168,106,.35)]"
    >
      {unavailable ? (
        <div className="relative block aspect-[6/5] overflow-hidden rounded-t-[28px] bg-pine" aria-label={`معاينة ${d.name}`}>
          <Preview d={d} />
          <div className="absolute inset-0 grid place-items-center bg-black/55 backdrop-blur-[2px]">
            <span className="inline-flex items-center gap-2 rounded-full bg-cream px-5 py-2.5 font-bold text-burgundy"><Clock size={16} /> قريبًا</span>
          </div>
        </div>
      ) : (
        <a href={d.demoUrl} target="_blank" rel="noreferrer" onClick={() => window.dispatchEvent(new CustomEvent("basma:demo-open"))} aria-label={`معاينة ${d.name}`} className="relative block aspect-[6/5] overflow-hidden rounded-t-[28px] bg-pine">
          <Preview d={d} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-md">
            نسخة تجريبية
          </span>
          <span className="absolute inset-x-0 bottom-4 flex translate-y-3 justify-center opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="inline-flex items-center gap-2 rounded-full bg-cream px-5 py-2.5 text-sm font-bold text-burgundy shadow-xl">
              <Eye size={16} /> معاينة مباشرة
            </span>
          </span>
        </a>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3 text-[12px] font-semibold">
          <span className="tracking-wide text-gold-2">{categoryLabel(d.category)}</span>
          {d.badge && <span className="rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-gold-2">{d.badge}</span>}
        </div>

        <h3 className="font-display-en mt-3 text-2xl font-semibold text-cream" dir="ltr" style={{ textAlign: "right" }}>{d.name}</h3>
        {d.nameAr && <p className="mt-0.5 text-sm font-semibold text-white/50">{d.nameAr}</p>}
        <p className="mt-3 flex-1 text-pretty text-[15px] leading-[1.85] text-white/65">{d.description}</p>

        <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-gold/25 bg-black/20 px-4 py-3">
          <span className="flex min-w-0 items-center gap-2.5 text-sm">
            <Lock size={15} className="shrink-0 text-gold" />
            <span className="text-white/60">كلمة السر</span>
            {d.password ? <b className="ltr truncate font-mono text-[15px] tracking-wider text-gold-2" dir="ltr">{d.password}</b> : <span className="text-white/55">تُؤكَّد عند الطلب</span>}
          </span>
          {d.password && (
            <button onClick={copy} aria-label="نسخ كلمة السر"
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition active:scale-90 ${copied ? "border-[#4ade80] bg-[#4ade80]/15 text-[#86efac]" : "border-gold/40 text-gold-2 hover:bg-gold/15"}`}>
              {copied ? <><Check size={13} /> تم النسخ</> : <><Copy size={13} /> نسخ</>}
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-2.5">
          {unavailable ? (
            <span className="btn btn-sm cursor-not-allowed border border-white/10 bg-white/5 text-white/45"><Clock size={16} /> النسخة التجريبية قريبًا</span>
          ) : (
            <a href={d.demoUrl} target="_blank" rel="noreferrer" onClick={() => window.dispatchEvent(new CustomEvent("basma:demo-open"))} className="btn btn-gold btn-sm group/b">
              شاهد النسخة التجريبية <ArrowUpLeft size={16} className="transition-transform duration-300 group-hover/b:-translate-y-0.5 group-hover/b:-translate-x-0.5" />
            </a>
          )}
          <a href={waLink(whatsapp, orderMessage(d.name))} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
            <MessageCircle size={16} /> اطلب التصميم ده
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Gallery({ designs, whatsapp }: { designs: Design[]; whatsapp: string }) {
  const [cat, setCat] = useState("all");

  // نعرض فقط التصنيفات اللي فيها تصميمات فعلًا — فلاتر نظيفة بلا خانات فاضية
  const cats = useMemo(() => CATEGORIES.filter((c) => c.key === "all" || designs.some((d) => d.category === c.key)), [designs]);
  const filtered = useMemo(() => designs.filter((d) => cat === "all" || d.category === cat), [designs, cat]);

  return (
    <section id="gallery" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="mx-auto max-w-2xl text-center">
          <p className="font-display-en text-xs font-semibold tracking-[0.45em] text-gold" dir="ltr">THE GALLERY</p>
          <h2 className="font-serif-ar mt-4 text-balance text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[1.3]">جرّب التصميم بنفسك <span className="gold-text">قبل ما تطلبه</span></h2>
          <div className="hairline mx-auto mt-6 w-40" />
          <p className="mt-6 text-pretty leading-[1.9] text-white/65">دي نسخة تجريبية عشان تشوف شكل الموقع بنفسك. تقدر تطلب تصميم خاص بتفاصيلك وأسماءكم وصوركم. كلمة السر مكتوبة على كل بطاقة — انسخها وادخل على طول.</p>
        </motion.div>

        <div id="types" className="mt-12 flex flex-wrap justify-center gap-2.5" role="tablist" aria-label="أنواع الهدايا">
          {cats.map((c) => {
            const active = cat === c.key;
            return (
              <button key={c.key} role="tab" aria-selected={active} onClick={() => setCat(c.key)}
                className={`rounded-full border px-5 py-2.5 text-sm font-bold transition active:scale-95 ${active ? "border-gold-2 bg-gold-2 text-[#2a1806] shadow-[0_10px_28px_-10px_rgba(232,207,154,.7)]" : "border-white/15 text-white/70 hover:border-gold/60 hover:text-white"}`}>
                {c.label}
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((d, i) => <DesignCard key={d.id} d={d} whatsapp={whatsapp} index={i} />)}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-12 rounded-3xl border border-white/10 py-16 text-center">
            <p className="font-serif-ar text-2xl">مفيش تصميمات في التصنيف ده حاليًا</p>
            <button onClick={() => setCat("all")} className="btn btn-outline btn-sm mt-6">عرض كل التصميمات</button>
          </div>
        )}
      </div>
    </section>
  );
}
