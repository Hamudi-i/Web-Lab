import React, { useState } from "react";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");

  const projectList = [
    {
      id: 1,
      title: "Movie Streaming Web Application",
      category: "frontend",
      description: "A responsive movie browsing and streaming UI with category filtering, search, and trailer modal previews.",
      tags: ["React", "Tailwind CSS", "Vite", "REST API"],
      image: "/public/Picture1.png",
      featured: true,
      demoLink: "#",
      githubLink: "#",
    },
    {
      id: 2,
      title: "Interactive Student Auth & State Manager",
      category: "state",
      description: "State-driven user authentication flow with session persistence, controlled form inputs, and real-time input validation.",
      tags: ["React useState", "Controlled Components", "Validation"],
      image: "/public/Picture2.png",
      featured: false,
      demoLink: "#",
      githubLink: "#",
    },
    {
      id: 3,
      title: "Hilcoe Contact Cards & Directory",
      category: "props",
      description: "Dynamic list rendering of Ethiopian student contact records with quick phone/email clipboard actions and contact addition modal.",
      tags: ["Props Mapping", "Array Filter", "CRUD State"],
      image: "/public/Picture3.png",
      featured: true,
      demoLink: "#",
      githubLink: "#",
    },
    {
      id: 4,
      title: "Async REST API Data Explorer",
      category: "api",
      description: "Live data integration using useEffect and Fetch API with loading skeleton UI, retry mechanism, and simulated network error handling.",
      tags: ["useEffect", "async/await", "Skeleton Loader", "JSONPlaceholder"],
      image: "/assets/react.svg",
      featured: false,
      demoLink: "#",
      githubLink: "#",
    },
  ];

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "frontend", label: "Frontend Apps" },
    { id: "state", label: "State & Auth" },
    { id: "props", label: "Props & Lists" },
    { id: "api", label: "API Calling" },
  ];

  const filtered = activeCategory === "all"
    ? projectList
    : projectList.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-12 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
          Lab Practice Projects
        </h2>
        <p className="text-slate-400 text-sm max-w-xl mx-auto">
          A showcase of practical lab exercises, frontend assignments, and full-stack experiments developed during Web II.
        </p>

        <div className="flex flex-wrap justify-center gap-2 mt-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                  : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {filtered.map((proj) => (
          <div
            key={proj.id}
            className="group bg-slate-900 border border-slate-800 hover:border-indigo-500/40 rounded-3xl p-6 transition-all duration-300 shadow-xl flex flex-col justify-between overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full">
                  {proj.category.toUpperCase()}
                </span>
                {proj.featured && (
                  <span className="text-xs font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-full">
                    ★ Featured
                  </span>
                )}
              </div>

              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                {proj.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">
                {proj.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {proj.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-lg bg-slate-950 text-slate-300 border border-slate-800 font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <span className="text-slate-500">Web II Lab Assignment</span>
              <div className="flex items-center gap-3">
                <span className="text-indigo-400 font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                  View Demo →
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
