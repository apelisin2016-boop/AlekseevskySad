import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ProductForm } from "@/components/admin/ProductForm";
import { createProduct } from "../actions";

export const dynamic = "force-dynamic";

export default async function AdminNewProductPage() {
  const categories = await prisma.category.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div>
      <Link href="/admin/products" className="text-sm text-pine-500 hover:text-pine-800">
        ← К списку товаров
      </Link>
      <h1 className="mt-2 font-serif text-2xl font-bold text-pine-900">Новый товар</h1>
      <p className="mt-1 text-sm text-pine-500">
        После создания добавьте варианты (размеры/цены) и фотографии.
      </p>
      <div className="mt-5">
        <ProductForm categories={categories} action={createProduct} />
      </div>
    </div>
  );
}
