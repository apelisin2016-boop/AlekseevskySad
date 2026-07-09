// Иконки соцсетей питомника (Telegram, ВКонтакте)

export function TelegramIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.94 4.6 18.9 19c-.23 1.02-.84 1.27-1.7.79l-4.7-3.47-2.27 2.18c-.25.25-.46.46-.94.46l.33-4.78L18.4 5.9c.38-.34-.08-.53-.6-.19L6.98 12.9l-4.64-1.45c-1-.32-1.02-1 .21-1.48l18.14-6.99c.84-.31 1.57.2 1.25 1.62Z" />
    </svg>
  );
}

export function VkIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.16 17c-5.06 0-8.32-3.53-8.45-9.32h2.6c.09 4.25 2.05 6.06 3.55 6.43V7.68h2.5v3.63c1.45-.16 2.97-1.87 3.48-3.63h2.44c-.39 2.16-2 3.87-3.14 4.57 1.14.57 2.98 2.06 3.69 4.75h-2.68c-.55-1.79-1.93-3.17-3.79-3.36V17h-.7Z" />
    </svg>
  );
}
