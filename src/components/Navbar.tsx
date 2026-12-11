"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { waLink, GENERAL_MESSAGE } from "@/lib/content";

const LINKS = [
  { href: "#home", label: "الرئيسية" },
  { href: "#gallery", label: "التصميمات" },
  { href: "#types", label: "أنواع الهدايا" },
  { href: "#pricing", label: "الأسعار" },
  { href: "#how", label: "كيف تطلب؟" },
  { href: "#contact", label: "تواصل معنا" },
];

export default function Navbar({ whatsapp }: { whatsapp: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "border-b border-gold/15 bg-ink/80 backdrop-blur-xl" : "border-b border-transparent bg-transparent"}`}>
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#home" className="leading-none" aria-label="BASMA DESIGN">
            <span className="block font-display-en text-[17px] font-semibold tracking-[0.3em] text-cream sm:text-xl" dir="ltr">
              BASMA <span className="gold-text">DESIGN</span>
            </span>
            <span className="mt-1.5 hidden text-[10px] italic tracking-[0.18em] text-white/45 font-display-en sm:block" dir="ltr">Every Memory Has Its Own Signature</span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="القائمة الرئيسية">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="group relative py-2 text-[15px] font-semibold text-white/75 transition hover:text-white">
                {l.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-center scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href={waLink(whatsapp, GENERAL_MESSAGE)} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm hidden sm:inline-flex">
              <MessageCircle size={16} /> واتساب
            </a>
            <button onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center rounded-full border border-gold/30 text-gold-2 lg:hidden" aria-label="فتح القائمة">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm" />
            <motion.aside
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "tween", duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-0 z-[70] flex h-full w-[84%] max-w-sm flex-col border-l border-gold/20 bg-ink px-7 py-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <span className="font-display-en text-lg font-semibold tracking-[0.3em]" dir="ltr">BASMA <span className="gold-text">DESIGN</span></span>
                <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80" aria-label="إغلاق"><X size={18} /></button>
              </div>
              <div className="hairline mt-6" />
              <nav className="mt-4 flex-1">
                {LINKS.map((l, i) => (
                  <motion.a key={l.href} href={l.href} onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + i * 0.05 }}
                    className="flex items-center justify-between border-b border-white/10 py-4 font-serif-ar text-2xl text-cream active:text-gold-2">
                    {l.label}<span className="text-xs text-gold/70">✦</span>
                  </motion.a>
                ))}
              </nav>
              <a href={waLink(whatsapp, GENERAL_MESSAGE)} target="_blank" rel="noreferrer" className="btn btn-gold w-full">
                <MessageCircle size={18} /> تواصل عبر واتساب
              </a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
