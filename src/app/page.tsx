import { getDesigns, getSettings } from "@/lib/store";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import MusicToggle from "@/components/MusicToggle";
import SeasonScene from "@/components/SeasonScene";
import { Features, Pricing, How, Why, Contact, Footer, FloatingWhatsApp } from "@/components/Sections";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [designs, settings] = await Promise.all([getDesigns(false), getSettings()]);
  const whatsapp = settings.whatsapp;

  return (
    <main className="relative min-h-screen bg-ink text-cream">
      <a href="#gallery" className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold-2 focus:px-5 focus:py-3 focus:font-bold focus:text-[#2a1806]">
        تخطي إلى التصميمات
      </a>
      <SeasonScene />
      <Navbar whatsapp={whatsapp} />
      <div className="relative z-10">
        <Hero whatsapp={whatsapp} />
        <Gallery designs={designs} whatsapp={whatsapp} />
        <Features />
        <Pricing s={settings} whatsapp={whatsapp} />
        <How />
        <Why />
        <Contact s={settings} whatsapp={whatsapp} />
        <Footer s={settings} />
      </div>
      <MusicToggle />
      <FloatingWhatsApp whatsapp={whatsapp} />
    </main>
  );
}
