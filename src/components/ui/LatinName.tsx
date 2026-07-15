// Латинское название сорта — Spectral italic, нефрит, кавычки-«лапки».
// На вход принимаем сырую строку из БД («Abies koreana 'Brilliant'»)
// и заменяем прямые апострофы на типографские ‘ ’.
export function LatinName({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  const pretty = children.replace(/'([^']*)'/g, "‘$1’");
  return <span className={`lat ${className}`}>{pretty}</span>;
}
