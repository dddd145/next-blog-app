"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Category } from "@/app/_types/Category";

const Page: React.FC = () => {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [coverImageURL, setCoverImageURL] = useState(
    "https://w1980.blob.core.windows.net/pg3/cover-img-red.jpg",
  );
  const [categoryIds, setCategoryIds] = useState<string[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    fetch("/api/categories", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  const toggleCategory = (id: string) => {
    setCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content, coverImageURL, categoryIds }),
    });
    if (res.ok) {
      const post = await res.json();
      router.push(`/posts/${post.id}`);
    }
  };

  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-bold">記事の新規作成</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="mb-1 block text-sm font-bold">タイトル</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded border border-slate-400 px-3 py-2"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-bold">本文</label>
          <textarea
            required
            rows={5}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full rounded border border-slate-400 px-3 py-2"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-bold">カバー画像URL</label>
          <input
            type="url"
            required
            value={coverImageURL}
            onChange={(e) => setCoverImageURL(e.target.value)}
            className="w-full rounded border border-slate-400 px-3 py-2"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-bold">カテゴリ</label>
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <label key={cat.id} className="flex items-center gap-1 text-sm">
                <input
                  type="checkbox"
                  checked={categoryIds.includes(cat.id)}
                  onChange={() => toggleCategory(cat.id)}
                />
                {cat.name}
              </label>
            ))}
          </div>
        </div>
        <button
          type="submit"
          className="cursor-pointer rounded bg-indigo-600 px-4 py-2 font-bold text-white"
        >
          記事を投稿
        </button>
      </form>
    </main>
  );
};

export default Page;