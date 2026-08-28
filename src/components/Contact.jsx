import React, { useState } from "react";

export default function Contact({
  name,
  username,
  email,
  phone,
  password,
  profile_picture,
  projects = [],
  isDark = true,
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div
      className={`rounded-[28px] border p-5 shadow-[0_18px_50px_rgba(15,23,42,0.12)] transition-all duration-300 hover:-translate-y-1 ${
        isDark ? "border-slate-800 bg-slate-900/80 text-slate-100" : "border-slate-200 bg-white text-slate-900"
      }`}
    >
      <div className="flex items-start gap-4">
        <img
          src={profile_picture}
          alt={name}
          className="h-16 w-16 rounded-2xl border-2 border-violet-500 object-cover shadow-lg shadow-violet-500/20"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate text-lg font-black tracking-tight">{name}</h3>
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${isDark ? "bg-emerald-500/10 text-emerald-300" : "bg-emerald-100 text-emerald-700"}`}>
              active
            </span>
          </div>
          {username && <p className="mt-1 text-xs font-mono font-semibold text-violet-500">@{username}</p>}
          <p className={`mt-2 text-xs ${isDark ? "text-slate-300" : "text-slate-600"}`}>{email}</p>
          <p className={`mt-1 text-xs font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`}>{phone}</p>
        </div>
      </div>

      {password && (
        <div
          className={`mt-5 rounded-2xl border p-3 ${
            isDark ? "border-slate-800 bg-slate-950/60" : "border-slate-200 bg-slate-50"
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                Password
              </span>
              <p className={`mt-1 font-mono text-sm ${isDark ? "text-slate-200" : "text-slate-800"}`}>
                {showPassword ? password : "••••••••"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="rounded-lg bg-violet-500/10 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-violet-500 transition hover:bg-violet-500/20"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>
      )}

      <div className={`mt-5 border-t pt-4 ${isDark ? "border-slate-800" : "border-slate-200"}`}>
        <h4 className={`mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] ${isDark ? "text-slate-400" : "text-slate-500"}`}>
          Projects
        </h4>
        <ul className="space-y-2 text-xs">
          {projects.map((project, idx) => (
            <li
              key={idx}
              className={`rounded-2xl border p-2.5 ${
                isDark ? "border-slate-800 bg-slate-950/60 text-slate-300" : "border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              <span className={`font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
                {project.title}: 
              </span>
              <span>{project.desc}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
