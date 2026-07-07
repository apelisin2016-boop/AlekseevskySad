import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/catalog/ProductCard";
import {
  getCatalogProducts,
  getCategories,
  getFeaturedProducts,
  getPublishedPosts,
} from "@/lib/catalog";
import { formatDate } from "@/lib/format";
import { site, telHref, telegramHref } from "@/lib/site";

export const dynamic = "force-dynamic";

const heroBadges = [
  { icon: "🌲", text: `Семейный питомник с ${site.foundedYear} года` },
  { icon: "✓", text: "Выращено у нас, не привоз" },
  { icon: "✦", text: "Редкие и коллекционные сорта" },
  { icon: "❄", text: "Честно про зимостойкость" },
  // Рейтинг Авито: 5,0 из 65 отзывов
  { icon: "★", text: "5,0 — рейтинг на Авито (65 отзывов)" },
];

const advantages = [
  {
    title: "Своё производство",
    text: "Выращиваем сами в Череповце — растения с рождения привыкли к климату Вологодской области.",
    icon: (
      <path d="M12 22V8M12 8C12 4 9 2 5 2c0 4 3 6 7 6Zm0 4c0-4 3-6 7-6 0 4-3 6-7 6Z" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: "Закрытая корневая система",
    text: "Саженцы в контейнерах приживаются практически на 100% и сажаются с весны до осени.",
    icon: (
      <path d="M8 10h8l1 11H7l1-11Zm-2 0h12M12 10V6m0 0a3 3 0 1 0-3-3c0 2 1.5 3 3 3Z" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: "Доставка и посадка",
    text: "Привезём по Череповцу и области, поможем с посадкой и расскажем, как ухаживать.",
    icon: (
      <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7m-9 0a2 2 0 1 0 4 0m8 0a2 2 0 1 0 4 0" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: "Честная консультация",
    text: "Подскажем, что действительно приживётся на вашем участке, а не то, что дороже.",
    icon: (
      <path d="M8 10h8M8 14h5m-9 7 3-3h10a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v13Z" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
];

export default async function HomePage() {
  const [featured, inStock, categories, posts] = await Promise.all([
    getFeaturedProducts(4),
    getCatalogProducts({ inStock: true, sort: "popular" }),
    getCategories(),
    getPublishedPosts(3),
  ]);

  const inStockPreview = inStock.filter((p) => !p.featured).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section
        aria-labelledby="home-hero-title"
        className="relative isolate flex min-h-[70svh] overflow-hidden bg-pine-900 text-cream-50 md:min-h-[80vh]"
      >
        <Image
          src="/images/hero.jpg"
          alt="Питомник хвойных растений Алексеевский сад, Череповец"
          fill
          priority
          sizes="100vw"
          quality={75}
          className="absolute inset-0 -z-20 object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/25" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/40 to-black/10"
        />

        <div className="container-page flex w-full items-end pb-14 pt-28 sm:pb-16 md:items-center md:py-24">
          <div className="mx-auto max-w-2xl text-center md:mx-0 md:text-left">
            <p className="animate-fade-up text-sm font-semibold uppercase tracking-[0.2em] text-gold-300">
              Семейный питомник · {site.city}
            </p>
            <h1
              id="home-hero-title"
              className="mx-auto mt-4 max-w-[12ch] animate-fade-up font-serif text-4xl font-bold leading-[1.05] tracking-tight sm:max-w-none sm:text-5xl lg:text-6xl md:mx-0"
              style={{ animationDelay: "80ms" }}
            >
              Хвойные, выращенные в Вологодской области
            </h1>
            <p
              className="mx-auto mt-5 max-w-xl animate-fade-up text-base leading-7 text-cream-100/90 sm:text-lg md:mx-0"
              style={{ animationDelay: "160ms" }}
            >
              Почти 20 лет выращиваем хвойные в Вологодской области — сортовые
              ели, пихты и можжевельники районированы к северному климату,
              консультируем честно
            </p>
            <div
              className="mt-8 flex animate-fade-up flex-col gap-3 sm:w-auto sm:flex-row md:justify-start"
              style={{ animationDelay: "240ms" }}
            >
              <Link href="/catalog" className="btn-gold w-full px-7 py-3.5 text-base sm:w-auto">
                Смотреть каталог
              </Link>
              <a
                href={telegramHref("Здравствуйте! Хочу подобрать растения для участка.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn w-full border border-cream-100/60 bg-cream-50/10 px-7 py-3.5 text-base text-cream-50 backdrop-blur-sm hover:bg-cream-50/20 sm:w-auto"
              >
                Написать в Telegram
              </a>
            </div>
            <ul
              className="mx-auto mt-6 flex max-w-xl animate-fade-up flex-col items-center gap-2 text-sm text-cream-100/90 sm:flex-row sm:flex-wrap sm:justify-center md:mx-0 md:justify-start"
              style={{ animationDelay: "320ms" }}
            >
              {heroBadges.map((badge) => (
                <li
                  key={badge.text}
                  className="inline-flex items-center gap-2 rounded-full border border-cream-100/20 bg-black/25 px-3 py-2 backdrop-blur-sm"
                >
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-cream-50/15 text-xs font-bold">
                    {badge.icon}
                  </span>
                  <span>{badge.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Преимущества */}
      <section className="container-page py-14 sm:py-20" aria-labelledby="advantages-heading">
        <h2 id="advantages-heading" className="sr-only">Почему выбирают наш питомник</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((a) => (
            <div key={a.title} className="card p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-pine-100 text-pine-700">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  {a.icon}
                </svg>
              </span>
              <h3 className="mt-4 font-serif text-lg font-bold text-pine-900">{a.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-pine-700">{a.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Категории */}
      <section className="container-page pb-14 sm:pb-20" aria-labelledby="categories-heading">
        <div className="flex items-end justify-between gap-4">
          <h2 id="categories-heading" className="font-serif text-2xl font-bold text-pine-900 sm:text-3xl">
            Что выращиваем
          </h2>
          <Link href="/catalog" className="shrink-0 text-sm font-semibold text-pine-700 hover:text-pine-900">
            Весь каталог →
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/catalog?category=${c.slug}`}
              className="card group overflow-hidden text-center transition-shadow hover:shadow-soft"
            >
              <div className="relative aspect-square bg-cream-200">
                <Image
                  src={`/images/plants/${c.slug}.svg`}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 50vw, 16vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-3">
                <p className="font-serif font-bold text-pine-900">{c.name}</p>
                <p className="text-xs text-pine-500">{c._count.products} видов</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Хиты */}
      {featured.length > 0 && (
        <section className="bg-cream-200/60 py-14 sm:py-20" aria-labelledby="featured-heading">
          <div className="container-page">
            <h2 id="featured-heading" className="font-serif text-2xl font-bold text-pine-900 sm:text-3xl">
              Хиты питомника
            </h2>
            <p className="mt-2 text-pine-700">Сорта, которые чаще всего уезжают в сады наших клиентов</p>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* В наличии */}
      {inStockPreview.length > 0 && (
        <section className="container-page py-14 sm:py-20" aria-labelledby="instock-heading">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 id="instock-heading" className="font-serif text-2xl font-bold text-pine-900 sm:text-3xl">
                Сейчас в наличии
              </h2>
              <p className="mt-2 text-pine-700">Можно приехать, посмотреть и забрать сегодня</p>
            </div>
            <Link
              href="/catalog?inStock=1"
              className="shrink-0 text-sm font-semibold text-pine-700 hover:text-pine-900"
            >
              Всё наличие →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {inStockPreview.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Блог */}
      {posts.length > 0 && (
        <section className="bg-pine-900 py-14 text-cream-100 sm:py-20" aria-labelledby="blog-heading">
          <div className="container-page">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 id="blog-heading" className="font-serif text-2xl font-bold text-cream-50 sm:text-3xl">
                  Советы садоводам
                </h2>
                <p className="mt-2 text-cream-200/80">Делимся опытом: посадка, уход, зимовка</p>
              </div>
              <Link href="/blog" className="shrink-0 text-sm font-semibold text-gold-300 hover:text-gold-400">
                Все статьи →
              </Link>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group rounded-2xl border border-cream-100/10 bg-pine-800/60 p-5 transition-colors hover:bg-pine-800"
                >
                  {post.publishedAt && (
                    <p className="text-xs text-cream-200/60">{formatDate(post.publishedAt)}</p>
                  )}
                  <h3 className="mt-2 font-serif text-lg font-bold leading-snug text-cream-50 group-hover:text-gold-300">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-cream-200/80">
                    {post.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Контакты / CTA */}
      <section className="container-page py-14 sm:py-20" aria-labelledby="visit-heading">
        <div className="card grid gap-8 p-6 sm:p-10 lg:grid-cols-2">
          <div>
            <h2 id="visit-heading" className="font-serif text-2xl font-bold text-pine-900 sm:text-3xl">
              Приезжайте в питомник
            </h2>
            <p className="mt-3 leading-relaxed text-pine-700">
              Лучший способ выбрать растение — увидеть его своими глазами.
              Покажем маточники, расскажем про каждый сорт и поможем составить
              композицию под ваш участок.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-pine-800">
              <li className="flex items-center gap-2.5">
                <span aria-hidden="true">📍</span> {site.address}
              </li>
              <li className="flex items-center gap-2.5">
                <span aria-hidden="true">🕘</span> {site.workHours}
              </li>
              <li className="flex items-center gap-2.5">
                <span aria-hidden="true">📞</span>
                <a href={telHref()} className="font-semibold hover:underline">{site.phone}</a>
              </li>
            </ul>
          </div>
          <div className="flex flex-col justify-center gap-3">
            <a href={telHref()} className="btn-primary py-3.5 text-base">Позвонить</a>
            <a
              href={telegramHref("Здравствуйте! Хочу приехать в питомник, подскажите, как проехать?")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-telegram py-3.5 text-base"
            >
              Написать в Telegram
            </a>
            <Link href="/contacts" className="btn-secondary py-3.5 text-base">
              Контакты и схема проезда
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
