"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import type { Category } from "@/app/_types/Category";

const Page: React.FC = () => {
  const { id } = useParams() as { id: string };
  const router = useRouter();
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const res = await fetch("/api/categories", { cache: "no-store" });
      const data: Category[] = await res.json();
      const target = data.find((c) => c.id === id);
      if (target) setName(target.name);
      setIsLoading(false);
    };
    load();
  }, [id]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`/api/admin/categories/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    if (res.ok) router.push("/admin/categories");
  };

  const handleDelete = async () => {
    if (!window.confirm("削除しますか？")) return;
    const res = await fetch(`/api/admin/categories/${id}`, { method: "DELETE" });
    if (res.ok) router.push("/admin/categories");
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-bold">カテゴリの編集</h1>
      <form onSubmit={handleUpdate} className="space-y-3">
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded border border-slate-400 px-3 py-2"
        />
        <div className="flex justify-between">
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