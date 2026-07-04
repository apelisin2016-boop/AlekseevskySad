import type { Category, Product } from "@prisma/client";

type Props = {
  categories: Category[];
  product?: Product;
  action: (formData: FormData) => Promise<void>;
};

// Общая форма создания/редактирования товара (server action)
export function ProductForm({ categories, product, action }: Props) {
  return (
    <form action={action} className="card space-y-4 p-5">
      {product && <input type="hidden" name="id" value={product.id} />}
      <div>
        <label htmlFor="pf-nameRu" className="label">Название *</label>
        <input
          id="pf-nameRu"
          name="nameRu"
          required
          defaultValue={product?.nameRu}
          placeholder="Туя западная «Смарагд»"
          className="input"
        />
      </div>
      <div>
        <label htmlFor="pf-nameLat" className="label">Латинское название</label>
        <input
          id="pf-nameLat"
          name="nameLat"
          defaultValue={product?.nameLat}
          placeholder="Thuja occidentalis 'Smaragd'"
          className="input"
        />
      </div>
      {product && (
        <div>
          <label htmlFor="pf-slug" className="label">Slug (адрес страницы)</label>
          <input id="pf-slug" name="slug" defaultValue={product.slug} className="input" />
        </div>
      )}
      <div>
        <label htmlFor="pf-category" className="label">Категория *</label>
        <select
          id="pf-category"
          name="categoryId"
          required
          defaultValue={product?.categoryId ?? categories[0]?.id}
          className="input"
        >
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="pf-description" className="label">Описание</label>
        <textarea
          id="pf-description"
          name="description"
          rows={5}
          defaultValue={product?.description}
          className="input resize-y"
        />
      </div>
      <div>
        <label htmlFor="pf-care" className="label">Посадка и уход</label>
        <textarea
          id="pf-care"
          name="careInfo"
          rows={4}
          defaultValue={product?.careInfo}
          className="input resize-y"
        />
      </div>
      <div className="flex flex-wrap gap-5">
        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-pine-800">
          <input
            type="checkbox"
            name="published"
            defaultChecked={product?.published ?? true}
            className="h-4 w-4 accent-pine-700"
          />
          Показывать на сайте
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-pine-800">
          <input
            type="checkbox"
            name="featured"
            defaultChecked={product?.featured ?? false}
            className="h-4 w-4 accent-pine-700"
          />
          Хит (на главной)
        </label>
      </div>
      <button type="submit" className="btn-primary w-full sm:w-auto">
        {product ? "Сохранить" : "Создать товар"}
      </button>
    </form>
  );
}
