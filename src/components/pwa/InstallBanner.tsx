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
    <div className="oz-install" role="dialog" aria-label="Установка приложения">
      <div className="min-w-0 flex-1">
        <p style={{ fontSize: "13px" }}>Установите приложение</p>
        <p className="oz-note-sign" style={{ fontSize: "12px" }}>Каталог под рукой, работает офлайн</p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "6px", flexShrink: 0 }}>
        <button type="button" onClick={install} className="o-btn o-btn--jade o-btn--sm">
          Установить
        </button>
        <button type="button" onClick={dismiss} className="oz-remove" style={{ textAlign: "center" }}>
          Не сейчас
        </button>
      </div>
    </div>
  );
}
