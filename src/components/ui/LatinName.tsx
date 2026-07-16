import { cn } from "./cn";

// Латинское название сорта — единственное место, где живёт Spectral italic.
//
// В данных сорт записан прямыми апострофами: Abies koreana 'Brilliant'.
// По типографике нужны «лапки»: Abies koreana ‘Brilliant’.
// Сложность — сорта вроде 'Kohout's Icebreaker': апостроф есть и внутри.
// Поэтому первый апостроф → открывающая лапка, последний → закрывающая,
// а все внутренние → типографский апостроф ’ (Kohout’s).
function typographize(latin: string): string {
  const first = latin.indexOf("'");
  const last = latin.lastIndexOf("'");
  if (first === -1 || first === last) return latin;

  const before = latin.slice(0, first);
  const inner = latin.slice(first + 1, last).replace(/'/g, "’");
  const after = latin.slice(last + 1);

  return `${before}‘${inner}’${after}`;
}

export function LatinName({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return <span className={cn("lat", className)}>{typographize(children)}</span>;
}
