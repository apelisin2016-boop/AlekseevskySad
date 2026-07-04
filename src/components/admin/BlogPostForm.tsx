import type { BlogPost } from "@prisma/client";

type Props = {
  post?: BlogPost;
  action: (formData: FormData) => Promise<void>;
};

export function BlogPostForm({ post, action }: Props) {
  return (
    <form action={action} className="card space-y-4 p-5">
      {post && <input type="hidden" name="id" value={post.id} />}
      <div>
        <label htmlFor="bp-title" className="label">Заголовок *</label>
        <input id="bp-title" name="title" required defaultValue={post?.title} className="input" />
      </div>
      {post && (
        <div>
          <label htmlFor="bp-slug" className="label">Slug (адрес страницы)</label>
          <input id="bp-slug" name="slug" defaultValue={post.slug} className="input" />
        </div>
      )}
      <div>
        <label htmlFor="bp-excerpt" className="label">Короткое описание (анонс)</label>
        <textarea id="bp-excerpt" name="excerpt" rows={2} defaultValue={post?.excerpt} className="input resize-y" />
      </div>
      <div>
        <label htmlFor="bp-cover" className="label">Обложка (URL картинки, необязательно)</label>
        <input id="bp-cover" name="cover" defaultValue={post?.cover} placeholder="/uploads/…" className="input" />
      </div>
      <div>
        <label htmlFor="bp-body" className="label">
          Текст статьи (markdown: ## заголовок, **жирный**, списки через «-»)
        </label>
        <textarea
          id="bp-body"
          name="body"
          rows={16}
          required
          defaultValue={post?.body}
          className="input resize-y font-mono text-xs"
        />
      </div>
      <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-pine-800">
        <input
          type="checkbox"
          name="draft"
          defaultChecked={post?.draft ?? true}
          className="h-4 w-4 accent-pine-700"
        />
        Черновик (не показывать на сайте)
      </label>
      <button type="submit" className="btn-primary w-full sm:w-auto">
        {post ? "Сохранить" : "Создать статью"}
      </button>
    </form>
  );
}
