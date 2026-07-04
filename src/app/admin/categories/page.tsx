import { prisma } from "@/lib/prisma";
import { createCategory, deleteCategory, updateCategory } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const categories = await prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
    include: { _count: { select: { products: true } } },
  });

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold text-pine-900">Категории</h1>

      <div className="mt-5 space-y-3">
        {categories.map((c) => (
          <form key={c.id} action={updateCategory} className="card p-4">
            <input type="hidden" name="id" value={c.id} />
            <div className="grid gap-3 sm:grid-cols-[80px_1fr_2fr]">
              <div>
                <label htmlFor={`c-order-${c.id}`} className="label">Порядок</label>
                <input
                  id={`c-order-${c.id}`}
                  name="sortOrder"
                  type="number"
                  defaultValue={c.sortOrder}
                  inputMode="numeric"
                  className="input"
                />
              </div>
              <div>
                <label htmlFor={`c-name-${c.id}`} className="label">
                  Название <span className="font-normal text-pine-400">/{c.slug}</span>
                </label>
                <input id={`c-name-${c.id}`} name="name" defaultValue={c.name} required className="input" />
              </div>
              <div>
                <label htmlFor={`c-desc-${c.id}`} className="label">Описание</label>
                <input id={`c-desc-${c.id}`} name="description" defaultValue={c.description} className="input" />
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <button type="submit" className="btn-secondary px-4 py-2 text-xs">Сохранить</button>
              {c._count.products === 0 ? (
                <button
                  type="submit"
                  formAction={deleteCategory}
                  className="btn px-4 py-2 text-xs text-red-700 hover:bg-red-50"
                >
                  Удалить
                </button>
              ) : (
                <span className="text-xs text-pine-400">{c._count.products} тов.</span>
              )}
            </div>
          </form>
        ))}
      </div>

      <form action={createCategory} className="card mt-5 border-dashed p-4">
        <p className="mb-3 text-sm font-semibold text-pine-800">+ Новая категория</p>
        <div className="grid gap-3 sm:grid-cols-[80px_1fr_2fr]">
          <div>
            <label htmlFor="nc-order" className="label">Порядок</label>
            <input id="nc-order" name="sortOrder" type="number" defaultValue={99} inputMode="numeric" className="input" />
          </div>
          <div>
            <label htmlFor="nc-name" className="label">Название *</label>
            <input id="nc-name" name="name" required placeholder="Кипарисовики" className="input" />
          </div>
          <div>
            <label htmlFor="nc-desc" className="label">Описание</label>
            <input id="nc-desc" name="description" className="input" />
          </div>
        </div>
        <button type="submit" className="btn-primary mt-3 px-4 py-2 text-xs">Добавить</button>
      </form>
    </div>
  );
}
