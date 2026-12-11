import { isAdmin } from "@/lib/auth";
import { getDesigns, getSettings } from "@/lib/store";
import { LoginForm, AdminDashboard } from "@/components/Admin";
import Snow from "@/components/Snow";

export const dynamic = "force-dynamic";

export const metadata = { title: "لوحة الإدارة | BASMA DESIGN", robots: { index: false, follow: false } };

export default async function AdminPage() {
  const admin = await isAdmin();
  if (!admin) {
    return (
      <main className="relative min-h-screen bg-[#071f18]">
        <Snow density={60} />
        <LoginForm />
      </main>
    );
  }
  const [designs, settings] = await Promise.all([getDesigns(true), getSettings()]);
  return (
    <main className="relative min-h-screen bg-[#071f18]">
      <Snow density={40} />
      <div className="relative z-10">
        <AdminDashboard designs={designs} settings={settings} />
      </div>
    </main>
  );
}
