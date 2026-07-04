"use client";

import { useEffect } from "react";

// Регистрирует service worker для офлайн-режима и установки PWA
export function PwaRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // офлайн-режим — прогрессивное улучшение, ошибку не показываем
    });
  }, []);

  return null;
}
