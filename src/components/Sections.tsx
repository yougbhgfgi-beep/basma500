"use client";
import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Check, Clapperboard, Crown, Gamepad2, Gift, Heart, Images, Layers, Lock, MessageCircle, Music,
  Send, Smartphone, Timer, WandSparkles, MousePointerClick, Eye, Rocket,
} from "lucide-react";
import { cleanPhone, displayPhone, waLink, GENERAL_MESSAGE } from "@/lib/content";

const fadeUp = { initial: { opacity: 0, y: 26 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" } };

function SectionHead({ kicker, title, desc }: { kicker: string; title: ReactNode; desc?: string }) {
  return (
    <motion.div {...fadeUp} transition={{ duration: 0.7 }} className="mx-auto max-w-2xl text-center">
      <p className="font-display-en text-xs font-semibold tracking-[0.45em] text-gold" dir="ltr">{kicker}</p>
      <h2 className="font-serif-ar mt-4 text-balance text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[1.3]">{title}</h2>
      <div className="hairline mx-auto mt-6 w-40" />
      {desc && <p className="mt-6 text-pretty leading-[1.9] text-white/65">{desc}</p>}
    </motion.div>
  );
}

/* ---------------- المميزات ---------------- */
const FEATURES = [
  { icon: Lock, title: "كلمة سر خاصة", desc: "موقعكم يتفتح بكلمة سر تختاروها." },
  { icon: Heart, title: "رسائل حب", desc: "رسايل مكتوبة مخصوص لحد غالي." },
  { icon: Images, title: "صور وذكريات", desc: "لحظاتكم في ألبوم مرتب وأنيق." },
  { icon: Music, title: "أغاني مفضلة", desc: "أغنيتكم تشتغل مع الموقع." },
  { icon: Clapperboard, title: "فيديوهات", desc: "كليبات تظهر في وقتها." },
  { icon: Timer, title: "عداد للذكريات", desc: "يحسب أيامكم أو يعد للمناسبة." },
  { icon: Gamepad2, title: "ألعاب تفاعلية", desc: "تخلي فتح الهدية تجربة." },
  { icon: Gift, title: "صناديق هدايا", desc: "بتتفتح وتطلع مفاجآت." },
  { icon: WandSparkles, title: "مؤثرات وأنيميشن", desc: "حركة ناعمة وتفاصيل بصرية." },
  { icon: Smartphone, title: "يتثبت كتطبيق", desc: "على شاشة الموبايل بأيقونة." },
  { icon: Layers, title: "إضافات حسب الطلب", desc: "ذكريات جديدة حسب نوع الموقع." },
];

export function Features() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead kicker="FEATURES" title={<>مميزات مواقع <span className="gold-text">بصمة ديزاين</span></>} />
        <div className="mt-14 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <motion.div key={f.title} {...fadeUp} transition={{ duration: 0.5, delay: (i % 4) * 0.07 }} whileHover={{ y: -5 }}
              className="group rounded-3xl border border-white/10 bg-white/[.025] p-5 transition-colors duration-500 hover:border-gold/45 hover:bg-white/[.05] sm:p-6">
              <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/30 text-gold-2 transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[8deg]"><f.icon size={21} strokeWidth={1.6} /></span>
              <h3 className="mt-4 font-bold text-cream">{f.title}</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/50">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- الأسعار ---------------- */
export function Pricing({ s, whatsapp }: { s: Record<string, string>; whatsapp: string }) {
  const plans = [
    { title: s.basic_title || "التصميم الأساسي", price: s.basic_price || "150", features: (s.basic_features || "").split("\n").filter(Boolean), tier: "basic" },
    { title: s.premium_title || "التصميم المميز", price: s.premium_price || "250", features: (s.premium_features || "").split("\n").filter(Boolean), tier: "premium" },
    { title: s.advanced_title || "التصميم المتطور", price: s.advanced_price || "350", features: (s.advanced_features || "").split("\n").filter(Boolean), tier: "advanced" },
  ];
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(138,36,56,.14),transparent_62%)]" />
      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHead kicker="PRICING" title={<>أسعار <span className="gold-text">واضحة</span> وبسيطة</>} desc="كل تصميم بيتنفذ بتفاصيل خاصة بيكم، عشان هديتكم تكون مختلفة ومميزة." />
        {s.offer_text && <p className="mx-auto mt-6 w-fit rounded-full border border-gold/40 px-5 py-2 text-sm font-bold text-gold-2">{s.offer_text}</p>}

        <div className="mt-14 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((p, i) => (
            <motion.div key={p.title} {...fadeUp} transition={{ duration: 0.6, delay: i * 0.12 }} whileHover={{ y: -6 }}
              className={`flex flex-col rounded-[30px] p-8 sm:p-10 ${p.tier === "premium" ? "border border-gold bg-cream text-[#2b140d] shadow-[0_40px_90px_-30px_rgba(201,168,106,.5)]" : "border border-gold/20 bg-white/[.03] text-cream"}`}>
              <div className="flex items-center gap-2.5">
                {p.tier === "premium" ? <Crown size={20} className="text-gold" /> : <Gift size={20} className="text-gold-2" />}
                <h3 className="text-xl font-bold">{p.title}</h3>
              </div>
              <div className="mt-6 flex items-baseline gap-2">
                <span className={`font-display-en text-6xl font-semibold leading-none ${p.tier === "premium" ? "text-burg2" : "gold-text"}`}>{p.price}</span>
                <span className="font-bold opacity-70">جنيه</span>
              </div>
              <div className={`my-7 h-px ${p.tier === "premium" ? "bg-[#2b140d]/10" : "bg-white/10"}`} />
              <ul className="flex-1 space-y-4">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 leading-relaxed">
                    <span className={`mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full ${p.tier === "premium" ? "bg-burg2 text-white" : "bg-gold/20 text-gold-2"}`}><Check size={12} strokeWidth={3} /></span>
                    <span className={p.tier === "premium" ? "text-[#2b140d]/85" : "text-white/75"}>{f}</span>
                  </li>
                ))}
              </ul>
              <a href={waLink(whatsapp, `أهلًا بصمة ديزاين ❤️\nحابب أطلب: ${p.title} (${p.price} جنيه)\nوعايز أعرف تفاصيل التنفيذ.`)} target="_blank" rel="noreferrer"
                className={`btn mt-9 w-full py-4 ${p.tier === "premium" ? "bg-burg2 text-white shadow-[0_16px_34px_-14px_rgba(138,36,56,.7)] hover:bg-[#a22b43]" : "btn-gold"}`}>
                اطلب تصميمك الآن
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- كيف تطلب ---------------- */
const STEPS = [
  { icon: MousePointerClick, title: "اختار التصميم", desc: "اللي عجبك من المعرض." },
  { icon: Eye, title: "جرّب النسخة التجريبية", desc: "شاهد الموقع بنفسك وجرّبه." },
  { icon: Send, title: "ابعت بياناتك", desc: "وصورك والتفاصيل المطلوبة." },
  { icon: Rocket, title: "استلم موقعك", desc: "نبدأ التنفيذ ونسلمك اللينك." },
];

export function How() {
  return (
    <section id="how" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead kicker="HOW TO ORDER" title={<>أربع خطوات <span className="gold-text">وهديتك جاهزة</span></>} />
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative border-t border-gold/35 pt-7 text-center sm:text-right">
              <span className="absolute -top-[5px] right-1/2 h-2.5 w-2.5 translate-x-1/2 rounded-full bg-gold shadow-[0_0_14px_rgba(201,168,106,.9)] sm:right-0 sm:translate-x-0" />
              <p className="font-display-en text-6xl font-semibold leading-none text-transparent [-webkit-text-stroke:1px_rgba(201,168,106,.45)]" dir="ltr">0{i + 1}</p>
              <span className="mt-5 inline-grid h-12 w-12 place-items-center rounded-full border border-gold/30 text-gold-2"><s.icon size={20} strokeWidth={1.6} /></span>
              <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-white/55">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- لماذا بصمة ديزاين ---------------- */
const WHY = [
  { title: "تصميمات مخصصة", desc: "كل موقع بيتبني على حكايتكم إنتوا." },
  { title: "اهتمام بالتفاصيل", desc: "من كلمة السر لأصغر حركة في الموقع." },
  { title: "تجربة تفاعلية مختلفة", desc: "الهدية تتعاش خطوة بخطوة، مش بتتقرا بس." },
  { title: "تصميم مناسب للهواتف", desc: "بيتفتح بسلاسة على أندرويد وآيفون." },
  { title: "أفكار متنوعة", desc: "للحب والصداقة وأعياد الميلاد والمناسبات." },
  { title: "سهولة التواصل والطلب", desc: "اختار وجرّب واطلب من واتساب." },
  { title: "تخصيص المحتوى", desc: "صوركم ورسايلكم وأغانيكم حسب رغبتكم." },
];

export function Why() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
        <motion.div {...fadeUp} transition={{ duration: 0.7 }} className="text-center lg:sticky lg:top-32 lg:self-start lg:text-right">
          <p className="font-display-en text-xs font-semibold tracking-[0.45em] text-gold" dir="ltr">WHY BASMA DESIGN</p>
          <h2 className="font-serif-ar mt-4 text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[1.3]">ليه تختار<br /><span className="font-display-en gold-text tracking-wide" dir="ltr">BASMA DESIGN</span> ؟</h2>
          <div className="hairline mx-auto mt-6 w-40 lg:mx-0 lg:mr-0" />
          <p className="mt-6 text-pretty leading-[1.9] text-white/65">لأن الهدية الحقيقية مش بتتشرا… دي بتتحكي. وإحنا بنحوّل حكايتكم لموقع يعيش معاكم.</p>
        </motion.div>

        <div>
          {WHY.map((w, i) => (
            <motion.div key={w.title} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group flex items-start gap-5 border-b border-white/10 py-5 transition-colors hover:border-gold/45">
              <span className="font-display-en pt-1 text-lg italic text-gold/70 transition-colors group-hover:text-gold-2" dir="ltr">0{i + 1}</span>
              <div>
                <h3 className="text-lg font-bold text-cream">{w.title}</h3>
                <p className="mt-1 text-[14.5px] leading-relaxed text-white/50">{w.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- تواصل ---------------- */
export function Contact({ s, whatsapp }: { s: Record<string, string>; whatsapp: string }) {
  const socials = [
    s.tiktok && { label: "TikTok", href: s.tiktok },
    s.instagram && { label: "Instagram", href: s.instagram },
    s.facebook && { label: "Facebook", href: s.facebook },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <motion.div {...fadeUp} transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[36px] border border-gold/40 bg-gradient-to-br from-burgundy via-[#3a0f19] to-pine px-7 py-14 text-center sm:px-14 sm:py-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(232,207,154,.16),transparent_60%)]" />
          <p className="relative font-display-en text-xs font-semibold tracking-[0.45em] text-gold-2" dir="ltr">CONTACT</p>
          <h2 className="font-serif-ar relative mt-4 text-balance text-[clamp(2rem,5vw,3.2rem)] font-bold leading-[1.3]">جاهز تبدأ <span className="gold-text">حكايتكم</span>؟</h2>
          <p className="relative mx-auto mt-5 max-w-lg text-pretty leading-[1.9] text-white/70">ابعت لنا اسم التصميم اللي عجبك أو فكرتك الخاصة على واتساب، وهنرتب معاك كل التفاصيل.</p>
          <div className="relative mt-9 flex flex-col items-center gap-4">
            <a href={waLink(whatsapp, GENERAL_MESSAGE)} target="_blank" rel="noreferrer" className="btn btn-gold px-9 py-4 text-[17px]">
              <MessageCircle size={20} /> اطلب عبر واتساب
            </a>
            <a href={`tel:+${cleanPhone(whatsapp)}`} className="ltr text-lg font-semibold tracking-[0.12em] text-white/75 transition hover:text-gold-2" dir="ltr">
              {displayPhone(whatsapp)}
            </a>
          </div>
          {socials.length > 0 && (
            <div className="relative mt-8 flex flex-wrap justify-center gap-x-7 gap-y-2 text-sm font-semibold text-white/60">
              {socials.map((x) => <a key={x.label} href={x.href} target="_blank" rel="noreferrer" className="transition hover:text-gold-2">{x.label}</a>)}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- الفوتر ---------------- */
export function Footer({ s }: { s: Record<string, string> }) {
  return (
    <footer className="border-t border-gold/20 bg-[#04150f]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div className="text-center md:text-right">
            <p className="font-display-en text-2xl font-semibold tracking-[0.3em]" dir="ltr">BASMA <span className="gold-text">DESIGN</span></p>
            <p className="font-display-en mt-2 italic text-blush/90" dir="ltr">Every Memory Has Its Own Signature. 💗</p>
            <p className="font-serif-ar mt-4 text-xl text-white/65">كل ذكرى ليها بصمتها الخاصة.</p>
          </div>
          <nav aria-label="روابط الفوتر" className="flex flex-wrap items-start justify-center gap-x-8 gap-y-3 font-semibold text-white/65 md:justify-end">
            <a className="transition hover:text-gold-2" href="#home">الرئيسية</a>
            <a className="transition hover:text-gold-2" href="#gallery">التصميمات</a>
            <a className="transition hover:text-gold-2" href="#pricing">الأسعار</a>
            <a className="transition hover:text-gold-2" href={waLink(s.whatsapp || "", GENERAL_MESSAGE)} target="_blank" rel="noreferrer">واتساب</a>
            {s.tiktok && <a className="transition hover:text-gold-2" href={s.tiktok} target="_blank" rel="noreferrer">TikTok</a>}
          </nav>
        </div>
        <div className="hairline mt-12" />
        <p className="mt-6 text-center text-sm text-white/40" dir="ltr">© BASMA DESIGN – All Rights Reserved.</p>
      </div>
    </footer>
  );
}

/* ---------------- زر واتساب ثابت ---------------- */
export function FloatingWhatsApp({ whatsapp }: { whatsapp: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(window.scrollY > 360);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <motion.a
      initial={false} animate={{ opacity: show ? 1 : 0, y: show ? 0 : 20, pointerEvents: show ? "auto" : "none" }}
      href={waLink(whatsapp, GENERAL_MESSAGE)} target="_blank" rel="noreferrer" aria-label="تواصل عبر واتساب"
      className="fixed bottom-5 left-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25a55a] text-white shadow-[0_16px_36px_-8px_rgba(37,165,90,.7)] transition hover:scale-105 active:scale-95 sm:left-6"
    >
      <MessageCircle size={26} />
    </motion.a>
  );
}
