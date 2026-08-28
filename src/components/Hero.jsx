import React from "react";

export default function Hero({ onExploreProjects, onContactMe }) {
  return (
    <section id="about" className="py-12 sm:py-16 text-center max-w-4xl mx-auto px-4">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold mb-6">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>HILCOE School of Computer Science & Technology</span>
        <span>•</span>
        <span>Web II Student Portfolio</span>
      </div>

      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-6 leading-tight">
        Building Modern Web Apps with <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">React & Vite</span>
      </h1>

      <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
        Welcome to my Web II Lab submission showcase! Here you will find all the lab practical exercises including Component Composition, Controlled State, Props Drilling, and Asynchronous REST API integration.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {["React 19", "Vite", "Tailwind CSS v4", "JavaScript ES6+", "REST APIs", "Git & GitHub"].map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 bg-slate-900 border border-slate-800 text-slate-300 text-xs font-medium rounded-lg shadow-sm"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={onExploreProjects}
          className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/30 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          View Practice Projects ↓
        </button>
        <button
          onClick={onContactMe}
          className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-sm font-semibold transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          Get In Touch
        </button>
      </div>
    </section>
  );
}
