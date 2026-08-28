import React, { useState, useEffect } from "react";

export default function ApiDemo({ isDark = true }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=6")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch data from API");
        }
        return response.json();
      })
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className={`mx-auto max-w-6xl rounded-[28px] border p-6 shadow-[0_20px_60px_rgba(15,23,42,0.18)] transition-colors ${isDark ? "border-slate-800 bg-slate-900/80" : "border-slate-200 bg-white/80"}`}>
      <div className="mb-6 text-center">
        <p className={`text-[10px] font-semibold uppercase tracking-[0.28em] ${isDark ? "text-violet-300" : "text-violet-600"}`}>
          Live insights
        </p>
        <h2 className={`mt-2 text-3xl font-black tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
          Studio feed
        </h2>
        <p className={`mt-2 text-sm ${isDark ? "text-slate-300" : "text-slate-600"}`}>
          Fresh project highlights pulled in from an external API feed.
        </p>
      </div>

      {loading && (
        <p className="py-10 text-center text-sm font-semibold text-violet-500 animate-pulse">
          Loading fresh updates...
        </p>
      )}

      {error && (
        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-center text-sm text-rose-300">
          Error: {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className={`rounded-[24px] border p-5 shadow-sm transition-colors ${isDark ? "border-slate-800 bg-slate-950/60 text-slate-100" : "border-slate-200 bg-slate-50 text-slate-900"}`}
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-500">
                Post #{post.id}
              </span>
              <h3 className={`mt-3 text-lg font-black tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
                {post.title}
              </h3>
              <p className={`mt-3 text-sm leading-6 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                {post.body}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
