import React from "react";
import type { postModel } from "../types/Blog";
import { useNavigate } from "react-router-dom";

interface Props {
    post: postModel;
}

const BlogCard: React.FC<Props> = ({ post }) => {
    const navigate = useNavigate();

    const openPost = () => navigate(`/blog/${post._id}`);

    const openProfile = (e: React.MouseEvent) => {
        e.stopPropagation();
        navigate(`/requested-profile/${post.author?._id}`, {
            state: { profileId: String(post.author?._id) },
        });
    };

    const userName = post?.author?.userName ?? "Unknown author";
    const initial = userName.charAt(0).toUpperCase();
    const date = new Date(post.createdAt).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
    });

    return (
        <article
            onClick={openPost}
            className="group mx-auto w-full max-w-2xl cursor-pointer overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
        >
            {/* Author header */}
            <div className="flex items-center gap-3 px-5 pt-5">
                <button
                    type="button"
                    onClick={openProfile}
                    className="shrink-0 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                    aria-label={`View ${userName}'s profile`}
                >
                    {post?.author?.profilePicture ? (
                        <img
                            src={post.author.profilePicture}
                            alt={userName}
                            className="h-11 w-11 rounded-full object-cover ring-2 ring-white shadow"
                        />
                    ) : (
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-600 text-sm font-semibold text-white shadow">
                            {initial}
                        </div>
                    )}
                </button>

                <div className="min-w-0">
                    <button
                        type="button"
                        onClick={openProfile}
                        className="block max-w-full truncate text-left text-sm font-semibold text-gray-900 hover:text-emerald-600 hover:underline focus:outline-none"
                    >
                        {userName}
                    </button>
                    <p className="text-xs text-gray-500">{date}</p>
                </div>
            </div>

            {/* Content */}
            <div className="px-5 pb-4 pt-3">
                <p className="line-clamp-4 whitespace-pre-line text-[15px] leading-relaxed text-gray-700">
                    {post.content}
                </p>
            </div>

            {/* Image */}
            {post.postPicture && (
                <div className="bg-gray-50">
                    <img
                        src={post.postPicture}
                        alt="Post"
                        loading="lazy"
                        className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                </div>
            )}

            {/* Footer stats */}
            <div className="flex items-center gap-5 border-t border-gray-100 px-5 py-3 text-sm text-gray-500">
                <span className="flex items-center gap-1.5">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-5 w-5 text-rose-500"
                    >
                        <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
                    </svg>
                    <span className="font-medium">{post.likes.length}</span>
                </span>

                <span className="flex items-center gap-1.5">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.8}
                        stroke="currentColor"
                        className="h-5 w-5 text-emerald-500"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
                        />
                    </svg>
                    <span className="font-medium">{post.comments.length}</span>
                </span>

                <span className="ml-auto text-xs font-medium text-emerald-600 opacity-0 transition-opacity group-hover:opacity-100">
                    Read more →
                </span>
            </div>
        </article>
    );
};

export default BlogCard;