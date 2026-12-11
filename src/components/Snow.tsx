"use client";
import { useEffect, useRef } from "react";

export default function Snow({ density = 45, fixed = true }: { density?: number; fixed?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const small = window.innerWidth < 640;
    const count = small ? Math.round(density * 0.6) : density;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const onResize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
    window.addEventListener("resize", onResize);
    type F = { x: number; y: number; r: number; s: number; drift: number; phase: number; o: number };
    const flakes: F[] = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.8 + 0.5, s: Math.random() * 0.55 + 0.25,
      drift: Math.random() * 0.4 - 0.2, phase: Math.random() * Math.PI * 2, o: Math.random() * 0.4 + 0.25,
    }));
    let raf = 0; let t = 0;
    const tick = () => {
      t += 0.016; ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.s; f.x += f.drift + Math.sin(t + f.phase) * 0.25;
        if (f.y > h + 6) { f.y = -6; f.x = Math.random() * w; }
        if (f.x > w + 6) f.x = -6;
        if (f.x < -6) f.x = w + 6;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,252,240,${f.o})`; ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, [density]);
  return <canvas ref={ref} className={`${fixed ? "fixed" : "absolute"} inset-0 z-[5] pointer-events-none`} aria-hidden />;
}
