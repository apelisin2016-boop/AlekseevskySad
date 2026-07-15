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
      <div className="oz-note" style={{ maxWidth: "none", textAlign: "center" }} role="status">
        <p style={{ fontSize: "18px" }}>Заявка отправлена</p>
        <p className="oz-note-sign" style={{ marginTop: "8px" }}>
          Перезвоним в рабочее время — обычно в течение часа.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="oz-lead">
      <div>
        <label htmlFor="lead-name" className="o-field-label">Имя</label>
        <input id="lead-name" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="o-input" />
      </div>
      <div>
        <label htmlFor="lead-phone" className="o-field-label">Телефон</label>
        <input id="lead-phone" required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+7 (___) ___-__-__" autoComplete="tel" className="o-input" />
      </div>
      <div>
        <label htmlFor="lead-message" className="o-field-label">Вопрос или комментарий</label>
        <textarea id="lead-message" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Например: подберите живую изгородь вдоль забора 20 метров" className="o-input" style={{ resize: "vertical" }} />
      </div>
      {error && <p role="alert" className="oz-formerr">{error}</p>}
      <button type="submit" disabled={state === "sending"} className="o-btn o-btn--jade o-btn--wide">
        {state === "sending" ? "Отправляем…" : "Заказать обратный звонок"}
      </button>
      <p className="oz-note-sign">Нажимая кнопку, вы соглашаетесь на обработку персональных данных.</p>
    </form>
  );
}
