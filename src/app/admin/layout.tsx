import type { Metadata } from "next";
import { Suspense } from "react";
import { Toaster } from "sonner";
import { AdminNav } from "@/components/admin/AdminNav";
import { ActionToast } from "@/components/admin/ActionToast";

export const metadata: Metadata = {
  title: { default: "Админ-панель", template: "%s — Админка" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    // admin-light — светлый скоуп: возвращает кремово-хвойную тему внутри
    // админки, т.к. публичная витрина переведена на «Оранжерею».
    <div className="admin-light min-h-screen pb-20 md:pb-0">
      <AdminNav />
      <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 md:pl-60">{children}</div>

      {/* Тосты только в админке: на витрине их нет и не нужно.
          Suspense — из-за useSearchParams внутри ActionToast. */}
      <Suspense fallback={null}>
        <ActionToast />
      </Suspense>
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: "#ffffff",
            border: "1px solid #c2dbc8",
            color: "#101f16",
            borderRadius: "12px",
          },
        }}
      />
    </div>
  );
}
