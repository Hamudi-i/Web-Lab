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
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className={`text-2xl font-bold text-center mb-2 ${isDark ? "text-white" : "text-slate-900"}`}>
        API Calling Practice (JSONPlaceholder)
      </h2>
      <p className={`text-center text-sm mb-6 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
        Fetched live posts using <code className="text-indigo-500 font-mono font-bold">useEffect</code> and <code className="text-indigo-500 font-mono font-bold">fetch()</code>
      </p>

      {loading && (
        <p className="text-center text-indigo-500 text-sm animate-pulse py-8 font-semibold">
          Loading API data...
        </p>
      )}

      {error && (
        <div className="p-4 bg-red-950/60 border border-red-800 rounded-xl text-red-300 text-center text-sm">
          Error: {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className={`p-5 rounded-xl text-left flex flex-col justify-between border shadow-sm transition-colors ${
                isDark
                  ? "bg-slate-900 border-slate-800 text-slate-100"
                  : "bg-white border-slate-200 text-slate-900 shadow-slate-200/50"
              }`}
            >
              <div>
                <span className="text-xs font-mono text-indigo-500 font-bold">Post #{post.id}</span>
                <h3 className={`text-base font-bold mt-1 mb-2 capitalize line-clamp-1 ${isDark ? "text-white" : "text-slate-900"}`}>
                  {post.title}
                </h3>
                <p className={`text-xs line-clamp-3 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                  {post.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
