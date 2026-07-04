// Минимальный markdown-рендерер для статей блога:
// заголовки (##, ###), жирный/курсив, ссылки, списки, абзацы.
// Экранирует HTML — безопасен для пользовательского ввода из админки.

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function inline(text: string): string {
  return escapeHtml(text)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g,
      '<a href="$2">$1</a>'
    );
}

export function markdownToHtml(md: string): string {
  const lines = md.replaceAll("\r\n", "\n").split("\n");
  const out: string[] = [];
  let list: "ul" | "ol" | null = null;
  let paragraph: string[] = [];

  function flushParagraph() {
    if (paragraph.length) {
      out.push(`<p>${paragraph.map(inline).join("<br/>")}</p>`);
      paragraph = [];
    }
  }
  function closeList() {
    if (list) {
      out.push(`</${list}>`);
      list = null;
    }
  }

  for (const line of lines) {
    const trimmed = line.trim();
    const h = trimmed.match(/^(#{2,3})\s+(.*)$/);
    const ul = trimmed.match(/^[-•]\s+(.*)$/);
    const ol = trimmed.match(/^\d+[.)]\s+(.*)$/);

    if (trimmed === "") {
      flushParagraph();
      closeList();
    } else if (h) {
      flushParagraph();
      closeList();
      const tag = h[1].length === 2 ? "h2" : "h3";
      out.push(`<${tag}>${inline(h[2])}</${tag}>`);
    } else if (ul) {
      flushParagraph();
      if (list !== "ul") {
        closeList();
        out.push("<ul>");
        list = "ul";
      }
      out.push(`<li>${inline(ul[1])}</li>`);
    } else if (ol) {
      flushParagraph();
      if (list !== "ol") {
        closeList();
        out.push("<ol>");
        list = "ol";
      }
      out.push(`<li>${inline(ol[1])}</li>`);
    } else {
      closeList();
      paragraph.push(trimmed);
    }
  }
  flushParagraph();
  closeList();
  return out.join("\n");
}
