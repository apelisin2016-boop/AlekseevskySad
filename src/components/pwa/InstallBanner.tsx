"use client";

import { useEffect, useState } from "react";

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
    <div className="fixed inset-x-3 bottom-24 z-50 sm:inset-x-auto sm:right-5 sm:w-96" role="dialog" aria-label="Установка приложения">
      <div className="card flex items-center gap-3 p-4 shadow-soft">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pine-900" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 34 34">
            <path d="M17 6 L10 17 h4 l-5 8 h16 l-5-8 h4 Z" fill="#e5c884" />
            <rect x="15.5" y="25" width="3" height="4" fill="#a98263" />
          </svg>
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-pine-900">Установите приложение</p>
          <p className="text-xs text-pine-600">Каталог всегда под рукой, работает офлайн</p>
        </div>
        <div className="flex shrink-0 flex-col gap-1.5">
          <button type="button" onClick={install} className="btn-primary px-3 py-1.5 text-xs">
            Установить
          </button>
          <button
            type="button"
            onClick={dismiss}
            className="text-xs text-pine-500 hover:text-pine-800"
          >
            Не сейчас
          </button>
        </div>
      </div>
    </div>
  );
}
