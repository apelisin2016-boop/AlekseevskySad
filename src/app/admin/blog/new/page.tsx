import Link from "next/link";
import { BlogPostForm } from "@/components/admin/BlogPostForm";
import { createPost } from "../actions";

export default function AdminNewPostPage() {
  return (
    <div>
      <Link href="/admin/blog" className="text-sm text-pine-500 hover:text-pine-800">
        ← К списку статей
      </Link>
      <h1 className="mt-2 font-serif text-2xl font-bold text-pine-900">Новая статья</h1>
      <div className="mt-5">
        <BlogPostForm action={createPost} />
      </div>
    </div>
  );
}
