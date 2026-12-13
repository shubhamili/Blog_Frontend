import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useBlog } from "../hooks/useBlog";
import BlogCard from "../components/BlogCard";
import Spinner from "../components/Spinner";

export default function Home() {
  const { blogs, loading, fetchBlogs } = useBlog();
  const [query, setQuery] = useState("");
  const [popular, setPopular] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetchBlogs().catch(() => setFailed(true));
  }, [fetchBlogs]);

  const term = query.trim().toLowerCase();
  const stories = blogs.filter(post =>
    [post.content, post.author?.userName].some(value => value?.toLowerCase().includes(term))
  ).sort((a, b) => popular ? b.likes.length - a.likes.length :
    Date.parse(b.createdAt) - Date.parse(a.createdAt));

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16">
      <header className="masthead"><h1>Explore stories</h1></header>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-5">
        <div className="flex gap-2">
          {["Latest", "Most liked"].map((label, i) => (
            <button key={label} aria-pressed={popular === Boolean(i)} onClick={() => setPopular(Boolean(i))}
              className="rounded-full px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 aria-pressed:bg-emerald-700 aria-pressed:text-white">
              {label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-gray-600 focus-within:ring-2 focus-within:ring-emerald-600 max-sm:w-full">
          <Search size={17} />
          <input type="search" aria-label="Search loaded stories and authors" placeholder="Search stories or authors" value={query}
            onChange={e => setQuery(e.target.value)} className="w-full text-sm outline-none" />
        </label>
      </div>
      {loading ? <Spinner /> : failed ? (
        <div role="alert" className="py-12 text-center">Couldn?t load stories. <button className="underline" onClick={() => {
          setFailed(false);
          fetchBlogs().catch(() => setFailed(true));
        }}>Try again</button></div>
      ) : stories.length ? (
        <div className="grid gap-6 pt-6 md:grid-cols-2">
          {stories.map(post => <BlogCard key={post._id} post={post} />)}
        </div>
      ) : (
        <div className="py-12 text-center">
          {term ? <>No matching stories. <button className="underline" onClick={() => setQuery("")}>Clear search</button></>
            : <Link to="/create" className="underline">Write the first story</Link>}
        </div>
      )}
    </div>
  );
}
