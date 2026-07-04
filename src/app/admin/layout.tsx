import type { Metadata } from "next";
import { AdminNav } from "@/components/admin/AdminNav";

export const metadata: Metadata = {
  title: { default: "Админ-панель", template: "%s — Админка" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-cream-100 pb-20 md:pb-0">
      <AdminNav />
      <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 md:pl-60">
        {children}
      </div>
    </div>
  );
}
