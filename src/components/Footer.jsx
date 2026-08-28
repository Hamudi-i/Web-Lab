import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/80 py-8 px-6 text-center text-xs text-slate-400 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white text-xs">
            W2
          </div>
          <span className="font-semibold text-slate-300">
            Web II Lab Compilation Suite • HILCOE School of Computer Science & Technology
          </span>
        </div>

        <div className="flex items-center gap-4 text-slate-400">
          <span>React 19</span>
          <span>•</span>
          <span>Vite 8</span>
          <span>•</span>
          <span>Tailwind CSS</span>
          <span>•</span>
          <span>ESLint Configured</span>
        </div>
      </div>
    </footer>
  );
}

