"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import dayjs from "dayjs";
import DOMPurify from "isomorphic-dompurify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import type { Post } from "@/app/_types/Post";

const Page: React.FC = () => {
  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { id } = useParams() as { id: string };

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await fetch(`/api/posts/${id}`, {
          method: "GET",
          cache: "no-store",
        });
        if (!res.ok) {
          setPost(null);
          return;
        }
        const data: Post = await res.json();
        setPost(data);
      } catch (e) {
        console.error(e);
        setPost(null);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  if (isLoading) {
    return (
      <div className="text-gray-500">
        <FontAwesomeIcon icon={faSpinner} className="mr-1 animate-spin" />
        Loading...
      </div>
    );
  }

  if (!post) return <div>指定idの投稿の取得に失敗しました。</div>;

  const safeHTML = DOMPurify.sanitize(post.content, {
    ALLOWED_TAGS: ["b", "strong", "i", "em", "u", "br"],
  });

  return (
    <main className="space-y-3">
      <h1 className="text-2xl font-bold">{post.title}</h1>
      <div className="flex items-center justify-between text-sm text-slate-500">
        <div>{dayjs(post.createdAt).format("YYYY-MM-DD HH:mm")}</div>
        <div className="flex flex-wrap gap-1">
          {post.categories.map(({ category }) => (
            <span
              key={category.id}
              className="rounded border border-slate-400 px-2 py-0.5 text-xs text-slate-700"
            >
              {category.name}
            </span>
          ))}
        </div>
      </div>
      {post.coverImageURL && (
        <div className="relative h-64 w-full overflow-hidden rounded-xl">
          <Image
            src={post.coverImageURL}
            alt={post.title}
            fill
            className="object-cover"
          />
        </div>
      )}
      <div dangerouslySetInnerHTML={{ __html: safeHTML }} />
    </main>
  );
};

export default Page;