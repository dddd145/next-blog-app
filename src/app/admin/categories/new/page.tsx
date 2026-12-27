"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import type { Category } from "@/app/_types/Category";

const Page: React.FC = () => {
  const [name, setName] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchCategories = async () => {
    const res = await fetch("/api/categories", { cache: "no-store" });
    setCategories(await res.json());
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const res = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    if (res.ok) {
      setName("");
      await fetchCategories();
    }
    setIsSubmitting(false);
  };

  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-bold">カテゴリの新規作成</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="新しいカテゴリ名"
          className="w-full rounded border border-slate-400 px-3 py-2"
        />
        <button
          type="submit"
          disabled={isSubmitting || name.trim().length < 2}
          className="cursor-pointer rounded bg-indigo-600 px-4 py-2 font-bold text-white disabled:opacity-50"
        >
          カテゴリを作成
        </button>
      </form>
      <div className="space-y-1">
        <h2 className="font-bold">既存のカテゴリ</h2>
        <ul className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <li key={c.id}>
              <Link
                href={`/admin/categories/${c.id}`}
                className="rounded border border-slate-400 px-2 py-0.5 text-sm underline"
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
};

export default Page;