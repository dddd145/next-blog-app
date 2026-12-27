"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import type { Category } from "@/app/_types/Category";
import type { Post } from "@/app/_types/Post";

const Page: React.FC = () => {
  const { id } = useParams() as { id: string };
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [coverImageURL, setCoverImageURL] = useState("");
  const [categoryIds, setCategoryIds] = useState<string[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const [postRes, catRes] = await Promise.all([
        fetch(`/api/posts/${id}`, { cache: "no-store" }),
        fetch("/api/categories", { cache: "no-store" }),
      ]);
      if (catRes.ok) setCategories(await catRes.json());
      if (postRes.ok) {
        const post: Post = await postRes.json();
        setTitle(post.title);
        setContent(post.content);
        setCoverImageURL(post.coverImageURL || "");
        setCategoryIds(post.categories.map((c) => c.category.id));
      }
      setIsLoading(false);
    };
    load();
  }, [id]);

  const toggleCategory = (catId: string) => {
    setCategoryIds((prev) =>
      prev.includes(catId) ? prev.filter((c) => c !== catId) : [...prev, catId],
    );
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`/api/admin/posts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content, coverImageURL, categoryIds }),
    });
    if (res.ok) router.push("/admin/posts");
  };

  const handleDelete = async () => {
    if (!window.confirm("この記事を削除しますか？")) return;
    const res = await fetch(`/api/admin/posts/${id}`, { method: "DELETE" });
    if (res.ok) router.push("/admin/posts");
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-bold">記事の編集</h1>
      <form onSubmit={handleUpdate} className="space-y-3">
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
        <div className="flex justify-between pt-2">
          <button
            type="submit"
            className="cursor-pointer rounded bg-indigo-600 px-4 py-2 font-bold text-white"
          >
            更新
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="cursor-pointer rounded bg-rose-500 px-4 py-2 font-bold text-white"
          >
            削除
          </button>
        </div>
      </form>
    </main>
  );
};

export default Page;