import Link from "next/link";

export const metadata = { title: "الصفحة غير موجودة | BASMA DESIGN", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-ink px-5 text-center text-cream">
      <div className="w-full max-w-md rounded-[30px] border border-gold/25 bg-white/[.03] px-8 py-14">
        <p className="font-display-en text-6xl font-semibold gold-text" dir="ltr">404</p>
        <div className="hairline mx-auto my-7 w-32" />
        <h1 className="font-serif-ar text-3xl font-bold">الصفحة دي مش موجودة</h1>
        <p className="mt-3 leading-relaxed text-white/60">يمكن الرابط قديم أو اتكتب غلط — تعال نرجّعك للحكاية من أولها.</p>
        <Link href="/" className="btn btn-gold mt-8">الرجوع للرئيسية</Link>
      </div>
    </main>
  );
}
