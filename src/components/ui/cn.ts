// Минимальный склеиватель классов: отбрасывает false/undefined/''.
// Отдельной зависимости (clsx) ради этого в проект не тащим.
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
