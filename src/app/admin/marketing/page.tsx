import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { summary } from "@/lib/marketing";

export const dynamic = "force-dynamic";

export default async function Marketing() {
  const session = await getServerSession(authOptions);
  if ((session?.user as { role?: string } | undefined)?.role !== "admin") redirect("/admin/login");
  const data = await summary();
  if (!data) return <p>Для аналитики ВКонтакте задайте VK_READ_TOKEN на сервере.</p>;
  const { members, posts } = data;
  return (
    <main className="space-y-5">
      <h1 className="text-2xl font-bold text-pine-900">Алексеевский сад · ВКонтакте</h1>
      <section className="card p-5">
        <p>Подписчики группы</p>
        <strong className="text-3xl">{members?.toLocaleString("ru-RU") ?? "Нет данных"}</strong>
      </section>
      {(!posts || members == null) && <p role="alert">Часть данных недоступна. Проверьте соединение и права ключа VK.</p>}
      {posts && <section className="space-y-3">
        <h2 className="text-xl font-bold">Последние записи · {posts.length}</h2>
        <p className="text-sm">Доля взаимодействий — сумма отметок «Нравится», комментариев и репостов, делённая на просмотры. Прочерк означает, что показатель недоступен.</p>
        {posts.map(p => <article key={p.url} className="card space-y-3 p-4">
          <a className="break-words font-bold text-pine-900 underline" href={p.url}>{p.date} · {p.title}</a>
          <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-5">
            {Object.entries({ Просмотры: p.views, Лайки: p.likes, Комментарии: p.comments,
              Репосты: p.reposts, "Доля взаимодействий": p.rate }).map(([label, value]) =>
              <div key={label}><dt>{label}</dt><dd className="text-lg font-bold">{value ?? "—"}</dd></div>)}
          </dl>
        </article>)}
      </section>}
    </main>
  );
}
