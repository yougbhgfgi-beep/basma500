"use client";

import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="grid min-h-screen place-items-center bg-ink px-5 text-center text-cream">
      <div className="w-full max-w-md rounded-[30px] border border-gold/25 bg-white/[.03] px-8 py-14">
        <p className="text-4xl text-gold-2">✦</p>
        <div className="hairline mx-auto my-7 w-32" />
        <h1 className="font-serif-ar text-3xl font-bold">حصلت مشكلة مؤقتة</h1>
        <p className="mt-3 leading-relaxed text-white/60">جرّب تحديث الصفحة، ولو المشكلة فضلت كلّمنا على واتساب.</p>
        <button onClick={reset} className="btn btn-gold mt-8">جرّب تاني</button>
      </div>
    </main>
  );
}
