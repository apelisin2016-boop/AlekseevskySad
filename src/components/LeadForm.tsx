"use client";

import { useState } from "react";

export function LeadForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    setError(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, message, source: "form" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Не удалось отправить заявку");
        setState("error");
        return;
      }
      setState("done");
    } catch {
      setError("Ошибка сети — попробуйте ещё раз или позвоните нам");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-2xl bg-pine-50 p-6 text-center" role="status">
        <p className="font-serif text-xl font-bold text-pine-900">Заявка отправлена!</p>
        <p className="mt-2 text-sm text-pine-700">
          Перезвоним в рабочее время — обычно в течение часа.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="lead-name" className="label">Имя *</label>
        <input
          id="lead-name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          className="input"
        />
      </div>
      <div>
        <label htmlFor="lead-phone" className="label">Телефон *</label>
        <input
          id="lead-phone"
          required
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+7 (___) ___-__-__"
          autoComplete="tel"
          className="input"
        />
      </div>
      <div>
        <label htmlFor="lead-message" className="label">Вопрос или комментарий</label>
        <textarea
          id="lead-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Например: подберите живую изгородь вдоль забора 20 метров"
          className="input resize-y"
        />
      </div>
      {error && (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>
      )}
      <button type="submit" disabled={state === "sending"} className="btn-primary w-full py-3">
        {state === "sending" ? "Отправляем…" : "Заказать обратный звонок"}
      </button>
      <p className="text-xs leading-relaxed text-pine-500">
        Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
      </p>
    </form>
  );
}
