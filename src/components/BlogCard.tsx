import { ArrowUpRight, Heart, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import type { postModel } from "../types/Blog";

export default function BlogCard({ post }: { post: postModel }) {
  const name = post.author?.userName || "Unknown author";
  const author = <>
    {post.author?.profilePicture ?
      <img src={post.author.profilePicture} alt="" className="size-10 rounded-full object-cover" /> :
      <span className="grid size-10 place-items-center rounded-full bg-emerald-50 text-emerald-700">{name[0]}</span>}
    <span className="truncate font-medium">{name}</span>
  </>;

  return (
    <article className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-shadow hover:shadow-md">
      {post.postPicture && <img src={post.postPicture} alt="" loading="lazy" className="aspect-[2/1] w-full object-cover" />}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 text-sm">
          {post.author?._id ?
            <Link className="relative z-10 flex min-w-0 items-center gap-3 hover:underline"
              to={`/requested-profile/${post.author._id}`} state={{ profileId: post.author._id }}>{author}</Link>
            : <span className="flex items-center gap-3">{author}</span>}
          <time className="shrink-0 text-xs text-gray-500">{new Date(post.createdAt).toLocaleDateString(undefined, {dateStyle:"medium"})}</time>
        </div>
        <p className="my-5 line-clamp-5 whitespace-pre-line font-serif text-xl leading-relaxed wrap-anywhere">{post.content}</p>
        <footer className="mt-auto flex items-center gap-2 border-t border-gray-100 pt-4 text-sm text-gray-600">
          <Heart size={16} aria-label="Likes" />{post.likes.length}
          <MessageCircle className="ml-3" size={16} aria-label="Comments" />{post.comments.length}
          <Link to={`/blog/${post._id}`} aria-label={`Read story by ${name}`}
            className="ml-auto flex items-center gap-1 font-medium text-emerald-700 after:absolute after:inset-0 hover:underline">
            Read story <ArrowUpRight size={16} />
          </Link>
        </footer>
      </div>
    </article>
  );
}
