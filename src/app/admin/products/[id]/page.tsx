import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProductForm } from "@/components/admin/ProductForm";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import {
  addVariant,
  deleteImage,
  deleteProduct,
  deleteVariant,
  updateProduct,
  updateVariant,
  uploadImage,
} from "../actions";

export const dynamic = "force-dynamic";

export default async function AdminEditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [product, categories] = await Promise.all([
    prisma.product.findUnique({
      where: { id },
      include: {
        images: { orderBy: { sortOrder: "asc" } },
        variants: { orderBy: { price: "asc" } },
      },
    }),
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  if (!product) notFound();

  return (
    <div>
      <Link href="/admin/products" className="text-sm text-pine-500 hover:text-pine-800">
        ← К списку товаров
      </Link>
      <div className="mt-2 flex items-start justify-between gap-3">
        <h1 className="text-2xl font-bold text-pine-900">{product.nameRu}</h1>
        <Link
          href={`/product/${product.slug}`}
          className="shrink-0 text-sm text-pine-600 underline underline-offset-2 hover:text-pine-900"
        >
          на сайте ↗
        </Link>
      </div>

      <div className="mt-5 space-y-8">
        <ProductForm categories={categories} product={product} action={updateProduct} />

        {/* Варианты и остатки */}
        <section>
          <h2 className="mb-3 text-lg font-bold text-pine-900">
            Размеры, цены и склад
          </h2>
          <div className="space-y-3">
            {product.variants.map((v) => (
              <form key={v.id} action={updateVariant} className="card p-4">
                <input type="hidden" name="id" value={v.id} />
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="col-span-2 sm:col-span-1">
                    <label htmlFor={`v-label-${v.id}`} className="label">Размер</label>
                    <input id={`v-label-${v.id}`} name="label" defaultValue={v.label} required className="input" />
                  </div>
                  <div>
                    <label htmlFor={`v-sku-${v.id}`} className="label">Артикул</label>
                    <input id={`v-sku-${v.id}`} name="sku" defaultValue={v.sku} required className="input" />
                  </div>
                  <div>
                    <label htmlFor={`v-price-${v.id}`} className="label">Цена, ₽</label>
                    <input
                      id={`v-price-${v.id}`}
                      name="price"
                      type="number"
                      min={0}
                      defaultValue={v.price}
                      required
                      inputMode="numeric"
                      className="input"
                    />
                  </div>
                  <div>
                    <label htmlFor={`v-stock-${v.id}`} className="label">Остаток, шт.</label>
                    <input
                      id={`v-stock-${v.id}`}
                      name="stockQty"
                      type="number"
                      min={0}
                      defaultValue={v.stockQty}
                      required
                      inputMode="numeric"
                      className="input"
                    />
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  <button type="submit" className="btn-secondary px-4 py-2 text-xs">
                    Сохранить
                  </button>
                  <button
                    type="submit"
                    formAction={deleteVariant}
                    className="btn px-4 py-2 text-xs text-red-700 hover:bg-red-50"
                  >
                    Удалить
                  </button>
                </div>
              </form>
            ))}
          </div>

          <form action={addVariant} className="card mt-3 border-dashed p-4">
            <input type="hidden" name="productId" value={product.id} />
            <p className="mb-3 text-sm font-semibold text-pine-800">+ Новый вариант</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="col-span-2 sm:col-span-1">
                <label htmlFor="nv-label" className="label">Размер</label>
                <input id="nv-label" name="label" placeholder="60–80 см, C5" required className="input" />
              </div>
              <div>
                <label htmlFor="nv-sku" className="label">Артикул</label>
                <input id="nv-sku" name="sku" placeholder="TU-SMA-6080" required className="input" />
              </div>
              <div>
                <label htmlFor="nv-price" className="label">Цена, ₽</label>
                <input id="nv-price" name="price" type="number" min={0} required inputMode="numeric" className="input" />
              </div>
              <div>
                <label htmlFor="nv-stock" className="label">Остаток</label>
                <input id="nv-stock" name="stockQty" type="number" min={0} defaultValue={0} inputMode="numeric" className="input" />
              </div>
            </div>
            <button type="submit" className="btn-primary mt-3 px-4 py-2 text-xs">
              Добавить вариант
            </button>
          </form>
        </section>

        {/* Фотографии */}
        <section>
          <h2 className="mb-3 text-lg font-bold text-pine-900">Фотографии</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {product.images.map((img) => (
              <div key={img.id} className="card overflow-hidden">
                <div className="relative aspect-[4/3] bg-cream-200">
                  <Image src={img.url} alt={img.alt} fill sizes="200px" className="object-cover" />
                </div>
                <form action={deleteImage}>
                  <input type="hidden" name="id" value={img.id} />
                  <ConfirmSubmit
                    title="Удалить фото?"
                    description="Файл будет удалён с диска безвозвратно."
                    confirmLabel="Удалить фото"
                    className="w-full py-2 text-xs font-medium text-red-700 hover:bg-red-50"
                  >
                    Удалить фото
                  </ConfirmSubmit>
                </form>
              </div>
            ))}
          </div>
          <form action={uploadImage} className="card mt-3 border-dashed p-4">
            <input type="hidden" name="productId" value={product.id} />
            <label htmlFor="new-photo" className="label">Загрузить фото (jpg, png, webp — до 10 МБ)</label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="new-photo"
                type="file"
                name="file"
                accept="image/*"
                required
                className="input file:mr-3 file:rounded-lg file:border-0 file:bg-pine-100 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-pine-800"
              />
              <button type="submit" className="btn-primary shrink-0 px-5 py-2 text-sm">
                Загрузить
              </button>
            </div>
          </form>
        </section>

        {/* Опасная зона */}
        <section className="card border-red-200 p-4">
          <p className="text-sm font-semibold text-red-800">Удаление товара</p>
          <p className="mt-1 text-xs text-pine-500">
            Товар, его варианты и фото будут удалены. В уже созданных заказах
            останется снимок названия и цены.
          </p>
          <form action={deleteProduct} className="mt-3">
            <input type="hidden" name="id" value={product.id} />
            {/* Раньше удаление срабатывало с первого клика, без вопросов —
                вместе с вариантами и всеми фото. Теперь спрашиваем. */}
            <ConfirmSubmit
              title="Удалить товар?"
              description={`«${product.nameRu}» будет удалён вместе с вариантами и фотографиями. Действие необратимо. В уже созданных заказах останется снимок названия и цены.`}
              confirmLabel="Удалить товар"
              className="btn-primary bg-red-600 px-4 py-2 text-xs hover:bg-red-700"
            >
              Удалить товар
            </ConfirmSubmit>
          </form>
        </section>
      </div>
    </div>
  );
}
