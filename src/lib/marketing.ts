import { timingSafeEqual } from "node:crypto";
import { z } from "zod";

const group = "98146806";
const count = z.number().int().nonnegative();
const groups = z.array(z.object({ id: count, members_count: count }));
const counter = z.object({ count }).nullish();
const wall = z.object({
  items: z.array(z.object({
    id: count, owner_id: z.number(), date: count, text: z.string().optional(),
    likes: counter, comments: counter, reposts: counter, views: counter,
  })),
});

async function vk(method: string, params: Record<string, string>, token: string) {
  const response = await fetch("https://api.vk.com/method/" + method, {
    method: "POST", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(6000),
    body: new URLSearchParams({ ...params, access_token: token, v: "5.199" }),
  });
  if (!response.ok) throw new Error("VK HTTP");
  const data = await response.json();
  if (data.error || !data.response) throw new Error("VK API");
  return data.response;
}

export async function summary(token = process.env.VK_READ_TOKEN) {
  if (!token?.trim()) return null;
  const [members, posts] = await Promise.all([
    vk("groups.getById", { group_ids: group, fields: "members_count" }, token)
      .then(data => groups.parse(data.groups ?? data).find(g => String(g.id) === group)?.members_count)
      .catch(() => undefined),
    vk("wall.get", { owner_id: "-" + group, filter: "owner", count: "21" }, token)
      .then(data => wall.parse(data).items.filter(p => p.owner_id === -Number(group))
        .sort((a, b) => b.date - a.date).slice(0, 20).map(p => {
          const likes = p.likes?.count, comments = p.comments?.count;
          const reposts = p.reposts?.count, views = p.views?.count;
          const rate = views && likes != null && comments != null && reposts != null
            ? ((likes + comments + reposts) * 100 / views).toFixed(2).replace(".", ",") + "%"
            : "—";
          return {
            url: "https://vk.ru/wall" + p.owner_id + "_" + p.id,
            title: p.text?.trim().replace(/\s+/g, " ").slice(0, 80) || "Запись с вложением",
            date: new Date(p.date * 1000).toLocaleDateString("ru-RU", { timeZone: "Europe/Moscow" }),
            views, likes, comments, reposts, rate,
          };
        })).catch(() => undefined),
  ]);
  return { members, posts };
}

export function report(data: Awaited<ReturnType<typeof summary>>) {
  if (!data) return "Не настроен VK_READ_TOKEN.";
  const lines = ["Алексеевский сад · ВКонтакте", "Подписчики · " + (data.members ?? "нет данных")];
  if (!data.posts) lines.push("Записи недоступны. Проверьте права VK и соединение.");
  else if (!data.posts.length) lines.push("Записей пока нет.");
  else {
    lines.push("Лидеры по репостам среди последних записей (" + data.posts.length + ")");
    for (const p of [...data.posts].filter(p => p.reposts != null)
      .sort((a,b) => (b.reposts ?? 0) - (a.reposts ?? 0)).slice(0, 3)) {
      lines.push("", p.date + " · " + p.title, "Просмотры " + (p.views ?? "—") +
        " · Репосты " + p.reposts + " · Взаимодействия / просмотры " + p.rate, p.url);
    }
    if (!data.posts.some(p => p.reposts != null)) lines.push("Счётчики репостов недоступны.");
  }
  return lines.join("\n");
}

export async function telegram(req: Request) {
  const secret = process.env.TG_WEBHOOK_SECRET ?? "";
  const owner = process.env.TG_OWNER_ID ?? "";
  const header = req.headers.get("x-telegram-bot-api-secret-token") ?? "";
  if (!/^[\w-]{32,256}$/.test(secret) || !/^[1-9]\d+$/.test(owner) ||
      Buffer.byteLength(header) !== Buffer.byteLength(secret) ||
      !timingSafeEqual(Buffer.from(header), Buffer.from(secret))) {
    return new Response(null, { status: 403 });
  }
  const update = await req.json().catch(() => null);
  const msg = update?.message;
  if (msg?.chat?.type !== "private" || String(msg.chat.id) !== owner ||
      String(msg.from?.id) !== owner || !["/start", "/stats"].includes(msg.text)) {
    return new Response(null, { status: 204 });
  }
  return Response.json({
    method: "sendMessage", chat_id: msg.chat.id, link_preview_options: { is_disabled: true },
    text: msg.text === "/start" ? "Алексеевский сад · /stats — сводка ВКонтакте" : report(await summary()),
  });
}
