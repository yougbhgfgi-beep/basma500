"use client";
import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";

export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const wantedRef = useRef(true);
  const interruptedRef = useRef(false);
  const gestureHandledRef = useRef(false);
  const [on, setOn] = useState(false);

  const play = async () => {
    const audio = audioRef.current;
    if (!audio || !wantedRef.current) return;
    try {
      await audio.play();
      setOn(true);
    } catch {
      setOn(false);
    }
  };

  const pause = () => {
    audioRef.current?.pause();
    setOn(false);
  };

  useEffect(() => {
    const audio = new Audio("/audio/sapphire.mp3");
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.6;
    audioRef.current = audio;

    const startOnFirstGesture = () => {
      if (gestureHandledRef.current) return;
      gestureHandledRef.current = true;
      if (wantedRef.current) void play();
      window.removeEventListener("pointerdown", startOnFirstGesture);
      window.removeEventListener("keydown", startOnFirstGesture);
      window.removeEventListener("touchstart", startOnFirstGesture);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        if (!audio.paused) {
          interruptedRef.current = true;
          pause();
        }
      } else if (interruptedRef.current) {
        interruptedRef.current = false;
        void play();
      }
    };

    const handleDemoPause = () => {
      if (!audio.paused) interruptedRef.current = true;
      pause();
    };

    const handleDemoResume = () => {
      if (interruptedRef.current) {
        interruptedRef.current = false;
        void play();
      }
    };

    window.addEventListener("pointerdown", startOnFirstGesture, { once: true });
    window.addEventListener("keydown", startOnFirstGesture, { once: true });
    window.addEventListener("touchstart", startOnFirstGesture, { once: true, passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("basma:demo-open", handleDemoPause);
    window.addEventListener("focus", handleDemoResume);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("basma:demo-open", handleDemoPause);
      window.removeEventListener("focus", handleDemoResume);
      window.removeEventListener("pointerdown", startOnFirstGesture);
      window.removeEventListener("keydown", startOnFirstGesture);
      window.removeEventListener("touchstart", startOnFirstGesture);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggle = () => {
    if (wantedRef.current && on) {
      wantedRef.current = false;
      interruptedRef.current = false;
      pause();
    } else {
      wantedRef.current = true;
      void play();
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label={on ? "إيقاف الموسيقى" : "تشغيل الموسيقى"}
      title={on ? "إيقاف الأغنية" : "تشغيل أغنية sapphire"}
      className={`fixed bottom-5 right-4 z-40 grid h-12 w-12 place-items-center rounded-full border backdrop-blur-md transition active:scale-90 sm:right-6 ${on ? "border-gold-2 bg-gold-2 text-[#2a1806] shadow-[0_0_28px_rgba(232,207,154,.5)]" : "border-gold/35 bg-ink/70 text-gold-2 hover:border-gold-2"}`}
    >
      {on ? <Music size={19} /> : <VolumeX size={19} />}
      {on && <span className="absolute inset-0 rounded-full border border-gold-2 animate-ring" />}
    </button>
  );
}
