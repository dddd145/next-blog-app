"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import type { Category } from "@/app/_types/Category";

const Page: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchCategories = async () => {
    setIsLoading(true);
    const res = await fetch("/api/categories", { cache: "no-store" });
    const data = await res.json();
    setCategories(data);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`「${name}」を削除しますか？`)) return;
    const res = await fetch(`/api/admin/categories/${id}`, { method: "DELETE" });
    if (res.ok) await fetchCategories();
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <main className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">カテゴリの管理</h1>
        <Link
          href="/admin/categories/new"
          className="rounded bg-indigo-600 px-3 py-1.5 text-sm font-bold text-white hover:bg-indigo-700"
        >
          新規作成
        </Link>
      </div>
      <div className="space-y-2">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="flex items-center justify-between rounded border border-slate-300 p-3"
          >
            <Link
              href={`/admin/categories/${cat.id}`}
              className="font-semibold text-blue-600 underline"
            >
              {cat.name}
            </Link>
            <div className="flex gap-2">
              <Link
                href={`/admin/categories/${cat.id}`}
                className="rounded border border-slate-400 px-2 py-1 text-xs"
              >
                編集
              </Link>
              <button
                onClick={() => handleDelete(cat.id, cat.name)}
                className="cursor-pointer rounded bg-rose-500 px-2 py-1 text-xs font-bold text-white hover:bg-rose-600"
              >
                削除
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Page;