import React from "react";

export default function ThemeToggler({ isDark, setIsDark }) {
  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className={`inline-flex items-center justify-center rounded-xl border px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] transition-all ${
        isDark
          ? "border-slate-700 bg-slate-800 text-slate-100 hover:bg-slate-700"
          : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50 shadow-sm"
      }`}
    >
      {isDark ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}
