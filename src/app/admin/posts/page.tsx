"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import dayjs from "dayjs";
import type { Post } from "@/app/_types/Post";

const Page: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPosts = async () => {
    setIsLoading(true);
    const res = await fetch("/api/posts", { cache: "no-store" });
    setPosts(await res.json());
    setIsLoading(false);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`「${title}」を削除しますか？`)) return;
    const res = await fetch(`/api/admin/posts/${id}`, { method: "DELETE" });
    if (res.ok) await fetchPosts();
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <main className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">投稿記事の管理</h1>
        <Link
          href="/admin/posts/new"
          className="rounded bg-indigo-600 px-3 py-1.5 text-sm font-bold text-white hover:bg-indigo-700"
        >
          新規作成
        </Link>
      </div>
      <div className="space-y-2">
        {posts.map((post) => (
          <div
            key={post.id}
            className="flex flex-col gap-2 rounded border border-slate-300 p-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <Link
                href={`/admin/posts/${post.id}`}
                className="font-semibold text-blue-600 underline"
              >
                {post.title}
              </Link>
              <div className="text-xs text-slate-500">
                {dayjs(post.createdAt).format("YYYY-MM-DD HH:mm")}
              </div>
            </div>
            <div className="flex gap-2">
              <Link
                href={`/admin/posts/${post.id}`}
                className="rounded border border-slate-400 px-2 py-1 text-xs"
              >
                編集
              </Link>
              <button
                onClick={() => handleDelete(post.id, post.title)}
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