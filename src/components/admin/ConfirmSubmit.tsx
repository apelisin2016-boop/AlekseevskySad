"use client";

import { useRef } from "react";

// Кнопка отправки формы с подтверждением.
//
// Нативный <dialog> вместо библиотеки: он уже даёт модальность, фокус-ловушку,
// закрытие по Esc и доступность из коробки. Тащить ради этого Radix незачем.
//
// Используется там, где действие необратимо: удаление товара, фото, категории.
export function ConfirmSubmit({
  children,
  title,
  description,
  confirmLabel = "Удалить",
  className = "btn-primary bg-red-600 hover:bg-red-700",
}: {
  children: React.ReactNode;
  title: string;
  description: string;
  confirmLabel?: string;
  className?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  function confirm() {
    dialogRef.current?.close();
    // requestSubmit, а не submit: он проходит валидацию формы и вызывает
    // onSubmit-обработчики, как обычное нажатие кнопки.
    buttonRef.current?.form?.requestSubmit();
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className={className}
      >
        {children}
      </button>

      <dialog
        ref={dialogRef}
        className="w-[min(420px,calc(100vw-2rem))] rounded-2xl border border-pine-100 bg-white p-0 text-pine-950 shadow-xl backdrop:bg-pine-950/40"
        onClick={(e) => {
          // Клик по подложке (вне карточки) закрывает диалог
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <div className="p-5">
          <p className="text-base font-semibold">{title}</p>
          <p className="mt-2 text-sm leading-relaxed text-pine-600">{description}</p>
          <div className="mt-5 flex flex-wrap justify-end gap-2">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="btn-secondary"
            >
              Отмена
            </button>
            <button
              type="button"
              onClick={confirm}
              className="btn-primary bg-red-600 hover:bg-red-700"
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
