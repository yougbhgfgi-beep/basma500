"use client";
import { useEffect, useRef, useState } from "react";

type Occasion = "love" | "ramadan" | "eid-fitr" | "eid-adha" | "spring" | "summer" | "autumn" | "christmas" | "winter";

const OCCASIONS: Record<Occasion, { label: string; symbol: string; color: string }> = {
  love: { label: "موسم الحب", symbol: "♥", color: "#f7a9bc" },
  ramadan: { label: "رمضان كريم", symbol: "☾", color: "#f0d58a" },
  "eid-fitr": { label: "عيد فطر مبارك", symbol: "✦", color: "#f3d38a" },
  "eid-adha": { label: "عيد أضحى مبارك", symbol: "◈", color: "#e9c978" },
  spring: { label: "إشراقة الربيع", symbol: "❀", color: "#bde6a7" },
  summer: { label: "أجواء الصيف", symbol: "☀", color: "#ffd88a" },
  autumn: { label: "دفء الخريف", symbol: "🍂", color: "#d7a16c" },
  christmas: { label: "كريسماس مبارك", symbol: "✦", color: "#e8cf9a" },
  winter: { label: "أجواء الشتاء", symbol: "•", color: "#fff9ed" },
};

function getOccasion(date: Date): Occasion {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  if (m === 2 && d >= 12 && d <= 15) return "love";
  if (m === 12 && d >= 20) return "christmas";
  if ((m === 12 && d === 31) || (m === 1 && d <= 7)) return "winter";
  if (m === 2 || m === 3) {
    if (date.getFullYear() === 2026 && m === 3 && d <= 22) return "eid-fitr";
    return "ramadan";
  }
  if (m === 5 || m === 6) {
    if (date.getFullYear() === 2026 && m === 5 && d >= 26) return "eid-adha";
    return "spring";
  }
  if (m >= 6 && m <= 8) return "summer";
  if (m >= 9 && m <= 11) return "autumn";
  return "winter";
}

export default function SeasonScene({ density = 50 }: { density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [occasion, setOccasion] = useState<Occasion>("winter");

  useEffect(() => {
    setOccasion(getOccasion(new Date()));
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const info = OCCASIONS[occasion];
    document.documentElement.style.setProperty("--season-color", info.color);
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;
    const count = window.innerWidth < 640 ? Math.round(density * 0.55) : density;

    type Particle = { x: number; y: number; r: number; s: number; sway: number; phase: number; symbol: string };
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 8 + Math.random() * 9,
      s: 0.22 + Math.random() * 0.55,
      sway: Math.random() * 1.2 - 0.6,
      phase: Math.random() * Math.PI * 2,
      symbol: occasion === "love" ? (Math.random() > 0.45 ? "♥" : "✦")
        : occasion === "ramadan" || occasion === "eid-fitr" || occasion === "eid-adha" ? (Math.random() > 0.5 ? "✦" : "☾")
        : occasion === "spring" ? (Math.random() > 0.5 ? "❀" : "✦")
        : occasion === "summer" ? "•"
        : occasion === "autumn" ? "🍂"
        : occasion === "christmas" ? "✦"
        : "•",
    }));

    const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
    window.addEventListener("resize", resize);
    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.y += p.s;
        p.x += p.sway + Math.sin(p.phase + p.y * 0.008) * 0.18;
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
        if (p.x < -30) p.x = w + 20;
        if (p.x > w + 30) p.x = -20;
        ctx.globalAlpha = occasion === "winter" ? 0.5 : 0.72;
        ctx.fillStyle = info.color;
        ctx.font = `${p.r}px serif`;
        ctx.fillText(p.symbol, p.x, p.y);
      });
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [occasion, density]);

  const info = OCCASIONS[occasion];
  return (
    <>
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[5]" aria-hidden />
      <div className="pointer-events-none fixed right-4 top-[84px] z-[6] hidden items-center gap-2 rounded-full border border-[var(--season-color)]/30 bg-ink/55 px-3 py-1.5 text-xs font-bold text-[var(--season-color)] backdrop-blur-md sm:inline-flex" dir="rtl">
        <span>{info.symbol}</span>{info.label}
      </div>
    </>
  );
}
