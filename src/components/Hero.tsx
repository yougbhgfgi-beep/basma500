"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Gift as GiftIcon, X } from "lucide-react";
import { waLink, GENERAL_MESSAGE } from "@/lib/content";

const BAUBLES = [
  { x: 92, y: 80, c: "gold" }, { x: 113, y: 92, c: "burg" }, { x: 80, y: 120, c: "rose" },
  { x: 121, y: 128, c: "pearl" }, { x: 100, y: 142, c: "burg" }, { x: 62, y: 172, c: "gold" },
  { x: 97, y: 184, c: "pearl" }, { x: 133, y: 178, c: "rose" }, { x: 147, y: 198, c: "gold" }, { x: 52, y: 198, c: "burg" },
];
const LIGHTS: [number, number][] = [[100, 54], [84, 102], [118, 108], [68, 132], [134, 144], [100, 162], [50, 176], [150, 170], [76, 198], [122, 202], [100, 210], [40, 210], [160, 208], [108, 72]];

function Tree() {
  return (
    <div className="animate-sway">
      <svg viewBox="0 0 200 240" className="w-full drop-shadow-[0_30px_36px_rgba(0,0,0,.55)]" role="img" aria-label="شجرة كريسماس">
        <defs>
          <linearGradient id="t-pine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#23895f" /><stop offset=".55" stopColor="#115238" /><stop offset="1" stopColor="#09301f" /></linearGradient>
          <linearGradient id="t-shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity=".1" /><stop offset=".5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".32" /></linearGradient>
          <linearGradient id="t-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbefc9" /><stop offset="1" stopColor="#c9a86a" /></linearGradient>
          <radialGradient id="b-gold" cx=".35" cy=".3"><stop offset="0" stopColor="#fff6dc" /><stop offset=".5" stopColor="#e8cf9a" /><stop offset="1" stopColor="#9c7a3c" /></radialGradient>
          <radialGradient id="b-burg" cx=".35" cy=".3"><stop offset="0" stopColor="#ff9fb3" /><stop offset=".5" stopColor="#a82c44" /><stop offset="1" stopColor="#4d0f1c" /></radialGradient>
          <radialGradient id="b-rose" cx=".35" cy=".3"><stop offset="0" stopColor="#fff0f4" /><stop offset=".5" stopColor="#e9a0b6" /><stop offset="1" stopColor="#a8566f" /></radialGradient>
          <radialGradient id="b-pearl" cx=".35" cy=".3"><stop offset="0" stopColor="#fff" /><stop offset=".6" stopColor="#f3ebdc" /><stop offset="1" stopColor="#b9ad98" /></radialGradient>
          <radialGradient id="t-halo"><stop offset="0" stopColor="#ffeab8" stopOpacity=".55" /><stop offset="1" stopColor="#ffeab8" stopOpacity="0" /></radialGradient>
        </defs>
        <circle cx="100" cy="22" r="26" fill="url(#t-halo)" />
        <path d="M100 8l3.6 8.8 9.4.7-7.2 6.1 2.3 9.2L100 27.4l-8.1 5.4 2.3-9.2-7.2-6.1 9.4-.7z" fill="url(#t-gold)" />
        {[
          "M100 28 L142 96 Q100 108 58 96 Z",
          "M100 60 L160 150 Q100 166 40 150 Z",
          "M100 98 L178 208 Q100 228 22 208 Z",
        ].map((d, i) => (
          <g key={i}><path d={d} fill="url(#t-pine)" /><path d={d} fill="url(#t-shade)" /></g>
        ))}
        <rect x="91" y="212" width="18" height="22" rx="2" fill="#5a3420" />
        <path d="M64 94 Q100 108 136 94" stroke="#e8cf9a" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeDasharray="0.1 4.2" />
        <path d="M46 148 Q100 166 154 148" stroke="#e8cf9a" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeDasharray="0.1 4.2" />
        <path d="M30 206 Q100 228 170 206" stroke="#e8cf9a" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeDasharray="0.1 4.2" />
        {LIGHTS.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.5" fill="#ffe9b0" className="animate-twinkle" style={{ animationDelay: `${(i % 7) * 0.4}s` }} />
        ))}
        {BAUBLES.map((b, i) => {
          const r = 3.4 + (b.y - 70) / 70;
          return (
            <g key={i}>
              <circle cx={b.x} cy={b.y} r={r} fill={`url(#b-${b.c})`} />
              <circle cx={b.x - r * 0.35} cy={b.y - r * 0.4} r={r * 0.22} fill="#fff" opacity=".85" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function Gift({ size, from, to, band = "#e8cf9a", delay = "0s", open = false }: { size: number; from: string; to: string; band?: string; delay?: string; open?: boolean }) {
  return (
    <div className="animate-floaty2 relative" style={{ width: size, height: size, animationDelay: delay }}>
      <div className="absolute inset-x-0 bottom-0 h-[70%] rounded-md" style={{ background: `linear-gradient(135deg, ${from}, ${to})`, boxShadow: "0 16px 24px -10px rgba(0,0,0,.65), inset 0 1px 0 rgba(255,255,255,.2)" }}>
        <span className="absolute inset-y-0 left-1/2 w-[14%] -translate-x-1/2" style={{ background: band }} />
      </div>
      <div className={`absolute inset-x-[-5%] top-[3%] h-[30%] origin-bottom-right rounded-md transition-transform duration-700 ease-out ${open ? "-translate-y-4 -translate-x-[8%] -rotate-[20deg]" : ""}`}
        style={{ background: `linear-gradient(135deg, ${from}, ${to})`, boxShadow: "0 6px 12px -4px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.25)" }}>
        <span className="absolute inset-y-0 left-1/2 w-[14%] -translate-x-1/2" style={{ background: band }} />
        <span className="absolute -top-[62%] left-1/2 aspect-square w-[34%] -translate-x-[95%] rounded-full border-[2.5px]" style={{ borderColor: band }} />
        <span className="absolute -top-[62%] left-1/2 aspect-square w-[34%] -translate-x-[5%] rounded-full border-[2.5px]" style={{ borderColor: band }} />
      </div>
    </div>
  );
}

export default function Hero({ whatsapp }: { whatsapp: string }) {
  const [lid, setLid] = useState(false);
  const [modal, setModal] = useState(false);
  const timer = useRef<number | null>(null);

  const openGift = () => {
    setLid(true);
    timer.current = window.setTimeout(() => setModal(true), 520);
  };
  const closeGift = () => { setModal(false); setLid(false); };
  useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);

  // إغلاق نافذة الترحيب بمفتاح Escape + منع تمرير الخلفية
  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setModal(false); setLid(false); }
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [modal]);

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pb-14 pt-28">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hero.svg" alt="" fetchPriority="high" className="h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,32,26,.78),rgba(6,32,26,.55)_45%,#06201a)]" />
        <div className="absolute left-[8%] top-[18%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(232,207,154,.2),transparent_65%)]" />
        <div className="absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full bg-burg2/25 blur-[120px]" />
      </div>

      <div className="pointer-events-none absolute inset-0">
        {[[12, 14], [28, 62], [44, 22], [58, 74], [70, 12], [82, 48], [90, 26], [8, 78]].map(([l, t], i) => (
          <span key={i} className="animate-twinkle absolute text-gold-2" style={{ left: `${l}%`, top: `${t}%`, fontSize: i % 3 === 0 ? 15 : 10, animationDelay: `${i * 0.5}s` }}>✦</span>
        ))}
        <span className="animate-floaty absolute right-[9%] top-[26%] text-xl opacity-70">🦋</span>
        <span className="animate-floaty2 absolute bottom-[30%] left-[7%] text-lg text-blush/60">♥</span>
        <span className="animate-floaty absolute right-[44%] top-[14%] text-sm text-blush/40" style={{ animationDelay: "1.5s" }}>♥</span>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_.9fr]">
        <div className="text-center lg:text-right">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center justify-center gap-4 lg:justify-end" dir="ltr">
              <span className="h-px w-10 bg-gold/60" />
              <span className="font-display-en text-sm font-semibold tracking-[0.42em] text-gold-2">BASMA DESIGN</span>
            </div>
            <p className="mt-3 font-display-en text-[15px] italic text-white/65" dir="ltr">Every Memory Has Its Own Signature. 💗</p>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.12 }}
            className="font-serif-ar mt-7 text-[clamp(2.3rem,5.4vw,4.2rem)] font-bold leading-[1.35]">
            مش مجرد هدية…<br /><span className="gold-text">دي حكاية بتتحكي</span><br /><span className="gold-text whitespace-nowrap">بطريقتكم</span> <span className="whitespace-nowrap">❤️</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.28 }}
            className="mx-auto mt-6 max-w-xl text-pretty text-[17px] leading-[1.9] text-white/70 lg:mx-0">
            حوّل ذكرياتكم ورسائلكم وأجمل لحظاتكم إلى موقع خاص بيكم، مليان مفاجآت وتفاصيل معمولة مخصوص.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.42 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a href="#gallery" className="btn btn-gold">اكتشف تصميماتنا</a>
            <a href="#pricing" className="btn btn-outline">اطلب هديتك الآن</a>
            <a href={waLink(whatsapp, GENERAL_MESSAGE)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-3 text-[15px] font-semibold text-white/75 transition hover:text-white">
              <MessageCircle size={18} className="text-[#4ade80]" /> تواصل واتساب
            </a>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.25 }} className="relative mx-auto w-full max-w-[340px]">
          <div className="w-[230px] sm:w-[290px] mx-auto"><Tree /></div>
          <button onClick={openGift} disabled={lid} aria-label="افتح هدية الترحيب" className="relative mx-auto -mt-3 flex items-end justify-center gap-3 outline-none">
            <Gift size={54} from="#a82c44" to="#4d0f1c" delay="0s" />
            <Gift size={74} from="#157050" to="#09301f" delay=".6s" open={lid} />
            <Gift size={46} from="#e8cf9a" to="#a98343" band="#8a2438" delay="1.2s" />
          </button>
          <p className="mt-6 flex items-center justify-center gap-2 text-[13px] font-semibold tracking-wide text-gold-2/80">
            <GiftIcon size={15} /> اضغط على الهدية لتفتحها
          </p>
        </motion.div>
      </div>

      <AnimatePresence>
        {modal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeGift}
            className="fixed inset-0 z-[80] grid place-items-center bg-black/65 px-5 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.97 }} transition={{ type: "spring", damping: 22, stiffness: 240 }}
              onClick={(e) => e.stopPropagation()} role="dialog" aria-label="رسالة ترحيب"
              className="relative w-full max-w-md rounded-[28px] border border-gold/50 bg-cream p-9 text-center text-[#3a1410] shadow-[0_40px_90px_-20px_rgba(0,0,0,.7)]">
              <button onClick={closeGift} autoFocus className="absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-black/5 text-[#3a1410]/70" aria-label="إغلاق"><X size={16} /></button>
              <p className="text-gold text-xl">✦</p>
              <p className="font-script mt-1 text-[44px] leading-tight text-burg2" dir="ltr">Welcome to Basma Design</p>
              <p className="font-serif-ar mt-3 text-2xl font-bold">كل ذكرى ليها بصمتها الخاصة 💗</p>
              <p className="mt-2 leading-relaxed text-[#3a1410]/70">اختار التصميم اللي يشبه حكايتكم، وسيب الباقي علينا.</p>
              <a href="#gallery" onClick={closeGift} className="btn btn-gold mt-7 w-full">شوف التصميمات</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
