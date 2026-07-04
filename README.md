# Алексеевский сад — PWA питомника декоративных хвойных

Веб-приложение семейного питомника в Череповце: витрина с корзиной и оформлением
заказа, заявки через сайт и WhatsApp, админ-панель для учёта склада и заказов
с телефона. Устанавливается как PWA, работает офлайн, серверный рендеринг для SEO.

## Стек

- **Next.js 15 (App Router) + TypeScript** — фронтенд и API в одном проекте
- **Tailwind CSS** — стилизация (палитра: хвойный зелёный / кремовый / дерево / золото)
- **Prisma ORM** — SQLite для разработки, PostgreSQL для продакшена
- **NextAuth (Credentials)** — авторизация админа
- **PWA** — manifest + собственный service worker (офлайн-кэш каталога)
- **Платежи** — абстрактный `PaymentProvider` с реализацией ЮKassa (за фичефлагом)

## Быстрый старт

```bash
# 1. Зависимости
npm install

# 2. Переменные окружения
cp .env.example .env
# отредактируйте .env: NEXTAUTH_SECRET, контакты, WhatsApp-номер

# 3. База данных (SQLite создаётся автоматически) и сид-данные
npm run db:push
npm run db:seed

# 4. Запуск
npm run dev
```

Сайт: http://localhost:3000
Админка: http://localhost:3000/admin — логин/пароль из `ADMIN_EMAIL` / `ADMIN_PASSWORD`
(по умолчанию `admin@alekseevsky-sad.ru` / `admin12345` — **смените в проде!**).

Сид создаёт 6 категорий, 12 растений с вариантами и остатками, 3 статьи блога и админа.

## Структура

```
prisma/
  schema.prisma        # модель данных (категории, товары, варианты, заказы, заявки, блог)
  seed.ts              # сид-данные
src/
  app/                 # страницы (App Router)
    catalog/           # каталог с фильтрами и поиском
    product/[slug]/    # карточка растения (JSON-LD Product/Offer)
    cart/, checkout/   # корзина и оформление заказа
    blog/, contacts/   # блог и контакты с формой заявки
    admin/             # админка (за NextAuth): товары, склад, заказы, заявки, блог
    api/               # REST-эндпоинты: заказы, заявки, webhook оплаты
    sitemap.ts, robots.ts
  components/          # UI-компоненты
  lib/
    payments/          # платёжный слой: PaymentProvider + ЮKassa
    storage/           # хранилище фото: StorageDriver + локальный драйвер
    catalog.ts         # запросы каталога (фильтры, наличие, цена «от»)
    orders.ts          # создание заказа: транзакция, списание склада
public/
  sw.js                # service worker (офлайн-кэш)
  manifest.json        # PWA-манифест
uploads/               # фото, загруженные через админку (не в git)
```

## Ключевые решения

**Склад.** Остаток хранится на варианте товара (`ProductVariant.stockQty`).
Заказ списывает остатки в транзакции с проверкой наличия; отмена заказа в
админке возвращает растения на склад. В списке товаров админки — кнопки ±1
для быстрой правки остатков с телефона.

**Платежи (РФ).** Stripe/PayPal в России не работают, поэтому платёжный слой
абстрактный: интерфейс `PaymentProvider` (`src/lib/payments/provider.ts`) и
реализация ЮKassa. Пока `PAYMENTS_ENABLED=false`, покупателю доступны «оплата
при получении» и «оформить через WhatsApp». Для включения онлайн-оплаты:

1. Получите `shopId` и `secretKey` в личном кабинете ЮKassa.
2. В `.env`: `PAYMENTS_ENABLED="true"`, `YOOKASSA_SHOP_ID`, `YOOKASSA_SECRET_KEY`.
3. В кабинете ЮKassa укажите URL уведомлений: `https://ваш-домен/api/payments/webhook`.

Другие системы (Тинькофф Касса, СБП напрямую) добавляются реализацией того же
интерфейса и веткой в `getPaymentProvider()`.

**Фото.** Загрузка через админку идёт за абстракцией `StorageDriver`
(`src/lib/storage/`). По умолчанию — локальная папка `uploads/` (подходит для
VPS; включите её в бэкапы). Для Supabase Storage / Cloudinary реализуйте
драйвер и переключите `STORAGE_DRIVER`.

**База данных.** Схема без enum и массивов — работает и на SQLite, и на
PostgreSQL. Для продакшена:

1. В `prisma/schema.prisma` смените `provider = "sqlite"` на `"postgresql"`.
2. В `.env` укажите `DATABASE_URL="postgresql://…"`.
3. `npx prisma migrate dev --name init` (или `prisma db push` + `db:seed`).

## Скрипты

| Команда | Описание |
|---|---|
| `npm run dev` | запуск разработки |
| `npm run build` / `npm start` | продакшен-сборка и запуск |
| `npm run db:push` | применить схему к БД |
| `npm run db:migrate` | создать миграцию (для PostgreSQL) |
| `npm run db:seed` | сид-данные |
| `npm run db:studio` | Prisma Studio (просмотр БД) |

## Переменные окружения

Полный список — в [.env.example](.env.example): база данных, `NEXTAUTH_SECRET`,
домен (`NEXT_PUBLIC_SITE_URL` — важен для sitemap/OG/JSON-LD), телефон и
WhatsApp-номер (`7XXXXXXXXXX`), адрес и часы работы, ключи ЮKassa, драйвер
хранилища, логин/пароль первого админа.

## Деплой (российский VPS: Timeweb / Selectel / reg.ru)

1. Сервер: Ubuntu 22.04+, Node.js 20+, PostgreSQL, nginx.
2. Склонируйте репозиторий, заполните `.env` (продакшен-значения, PostgreSQL,
   реальный домен, надёжные `NEXTAUTH_SECRET` и `ADMIN_PASSWORD`).
3. Переключите Prisma на PostgreSQL (см. выше), выполните
   `npx prisma migrate deploy && npm run db:seed`.
4. `npm run build`, запуск `npm start` под pm2/systemd
   (`pm2 start npm --name sad -- start`).
5. nginx: reverse proxy на `localhost:3000` + HTTPS (Let's Encrypt / certbot).
   HTTPS обязателен для установки PWA и service worker.
6. Бэкапы: база PostgreSQL + папка `uploads/`.

Подойдёт и любая Node-совместимая платформа с PostgreSQL — принципиально только
задать переменные окружения и выполнить миграции.

## Что заменить перед запуском

- Контакты в `.env`: WhatsApp-номер, телефон, адрес, часы работы, домен.
- Реальные сорта, цены, остатки и фотографии (через админку).
- Координаты питомника в `src/components/seo/LocalBusinessJsonLd.tsx`.
- iframe карты в `src/app/contacts/page.tsx`.
- Пароль админа (`ADMIN_PASSWORD` в `.env` до первого сида, либо смените хэш в БД).
