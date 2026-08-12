"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const DISMISS_KEY = "alekseevsky-install-dismissed";

// Баннер «Установить приложение»: появляется, когда браузер
// сообщает о возможности установки PWA (beforeinstallprompt).
export function InstallBanner() {
  const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onBeforeInstall(e: Event) {
      e.preventDefault();
      try {
        if (localStorage.getItem(DISMISS_KEY)) return;
      } catch {
        // localStorage недоступен — просто показываем баннер
      }
      setPromptEvent(e as BeforeInstallPromptEvent);
      setVisible(true);
    }
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    return () => window.removeEventListener("beforeinstallprompt", onBeforeInstall);
  }, []);

  if (!visible || !promptEvent) return null;

  async function install() {
    if (!promptEvent) return;
    setVisible(false);
    await promptEvent.prompt();
    setPromptEvent(null);
  }

  function dismiss() {
    setVisible(false);
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // ок, покажем в следующий раз
    }
  }

  return (
    <div
      className="fixed inset-x-3 bottom-24 z-50 sm:inset-x-auto sm:right-5 sm:w-96"
      role="dialog"
      aria-label="Установка приложения"
    >
      <div className="card-glass flex items-center gap-3 p-4">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-hair"
          aria-hidden="true"
        >
          <svg width="24" height="24" viewBox="0 0 34 34">
            <path d="M17 6 L10 17 h4 l-5 8 h16 l-5-8 h4 Z" fill="#47694F" />
            <rect x="15.5" y="25" width="3" height="4" fill="#858D7E" />
          </svg>
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm">Установите приложение</p>
          <p className="text-xs text-mut">Каталог под рукой, работает офлайн</p>
        </div>
        <div className="flex shrink-0 flex-col items-stretch gap-1.5">
          <Button variant="jade" size="sm" onClick={install}>
            Установить
          </Button>
          <button
            type="button"
            onClick={dismiss}
            className="text-[11px] text-dim transition-colors hover:text-fg"
          >
            Не сейчас
          </button>
        </div>
      </div>
    </div>
  );
}
