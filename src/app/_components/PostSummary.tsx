"use client";
import Link from "next/link";
import dayjs from "dayjs";
import DOMPurify from "isomorphic-dompurify";
import type { Post } from "@/app/_types/Post";

type Props = {
  post: Post;
};

const PostSummary: React.FC<Props> = ({ post }) => {
  const safeHTML = DOMPurify.sanitize(post.content, {
    ALLOWED_TAGS: ["b", "strong", "i", "em", "u", "br"],
  });

  return (
    <div className="rounded border border-slate-400 p-3">
      <div className="mb-1 flex items-center justify-between text-xs text-slate-500">
        <div>{dayjs(post.createdAt).format("YYYY-MM-DD HH:mm")}</div>
        <div className="flex flex-wrap gap-1">
          {post.categories.map(({ category }) => (
            <span
              key={category.id}
              className="rounded border border-slate-400 px-1.5 py-0.5 text-slate-700"
            >
              {category.name}
            </span>
          ))}
        </div>
      </div>
      <Link href={`/posts/${post.id}`}>
        <div className="mb-1 text-lg font-semibold">{post.title}</div>
        <div
          className="line-clamp-3 text-sm text-slate-700"
          dangerouslySetInnerHTML={{ __html: safeHTML }}
        />
      </Link>
    </div>
  );
};

export default PostSummary;