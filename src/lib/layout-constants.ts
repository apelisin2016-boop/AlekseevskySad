// Общие размеры шапки. Используются и в Header.tsx (клиентский компонент), и
// в серверных компонентах для scroll-margin-top у якорей на главной — чтобы
// sticky/fixed шапка никогда не перекрывала контент при переходе по ссылке
// вида /#catalog.
export const TOPBAR_HEIGHT = 36; // px, h-9
export const MAIN_NAV_HEIGHT = 72; // px, h-[72px]
export const HEADER_HEIGHT = TOPBAR_HEIGHT + MAIN_NAV_HEIGHT; // 108px
