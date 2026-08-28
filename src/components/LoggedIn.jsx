import React from "react";

export default function LoggedIn({ username, setIsLoggedIn }) {
  return (
    <div className="p-4 sm:p-8 max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[75vh]">
      <div className="w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden text-left">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-indigo-500 to-purple-600" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-emerald-500 flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-indigo-600/30">
              {username ? username.charAt(0).toUpperCase() : "U"}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-extrabold text-white tracking-tight">
                  Welcome, {username}!
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
                  Active Session
                </span>
              </div>
              <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
                Authenticated Web II Student Account • Hilcoe School of Computer Science
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsLoggedIn(false)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600/10 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-600/30 text-xs font-bold transition-all cursor-pointer shadow-sm hover:scale-105 active:scale-95"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
          <div className="bg-slate-950/70 border border-slate-800 p-4 rounded-2xl">
            <span className="text-slate-500 text-xs">Lab Assignments</span>
            <div className="text-2xl font-bold text-white mt-1">4 / 4</div>
            <span className="text-emerald-400 text-[11px]">100% Compiled</span>
          </div>
          <div className="bg-slate-950/70 border border-slate-800 p-4 rounded-2xl">
            <span className="text-slate-500 text-xs">Framework & Tools</span>
            <div className="text-2xl font-bold text-indigo-400 mt-1">React 19 + Vite</div>
            <span className="text-slate-400 text-[11px]">Tailwind CSS v4</span>
          </div>
          <div className="bg-slate-950/70 border border-slate-800 p-4 rounded-2xl">
            <span className="text-slate-500 text-xs">State Architecture</span>
            <div className="text-2xl font-bold text-purple-400 mt-1">Controlled</div>
            <span className="text-slate-400 text-[11px]">Hooks & Lifted State</span>
          </div>
        </div>

        <div className="bg-slate-950/50 rounded-2xl p-5 border border-slate-800/80">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
            Key Concepts Demonstrated in this Module:
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-400">
            <li className="flex items-center gap-2">
              <span className="text-emerald-400">✓</span> Controlled Form inputs with <code className="text-indigo-300">value</code> and <code className="text-indigo-300">onChange</code>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-emerald-400">✓</span> Conditional UI rendering based on <code className="text-indigo-300">isLoggedIn</code> state
            </li>
            <li className="flex items-center gap-2">
              <span className="text-emerald-400">✓</span> Lifting state up to parent <code className="text-indigo-300">App.jsx</code>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-emerald-400">✓</span> Dynamic user greetings using React props
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}