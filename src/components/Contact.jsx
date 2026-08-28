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
      className={`rounded-2xl p-6 text-left shadow-md flex flex-col justify-between border transition-colors ${
        isDark
          ? "bg-slate-900 border-slate-800 text-slate-100"
          : "bg-white border-slate-200 text-slate-900 shadow-slate-200/50"
      }`}
    >
      <div>
        <div className="flex items-center gap-4 mb-4">
          <img
            src={profile_picture}
            alt={name}
            className={`w-16 h-16 rounded-full object-cover border-2 border-indigo-500 shadow-sm ${
              isDark ? "bg-slate-800" : "bg-slate-100"
            }`}
          />
          <div>
            <h3 className={`text-lg font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
              {name}
            </h3>
            {username && (
              <p className="text-xs text-indigo-500 font-mono">@{username}</p>
            )}
            <p className={`text-xs ${isDark ? "text-slate-300" : "text-slate-600"}`}>
              {email}
            </p>
            <p className={`text-xs font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`}>
              {phone}
            </p>
          </div>
        </div>

        {password && (
          <div
            className={`mb-4 p-2.5 rounded-lg border flex items-center justify-between text-xs transition-colors ${
              isDark
                ? "bg-slate-950 border-slate-800"
                : "bg-slate-50 border-slate-200"
            }`}
          >
            <div>
              <span className={isDark ? "text-slate-400 font-medium" : "text-slate-500 font-medium"}>
                Password:{" "}
              </span>
              <span className={`font-mono font-semibold ${isDark ? "text-slate-200" : "text-slate-800"}`}>
                {showPassword ? password : "••••••••"}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-[11px] text-indigo-500 hover:text-indigo-600 font-semibold cursor-pointer"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        )}
      </div>

      <div className={`mt-2 pt-4 border-t ${isDark ? "border-slate-800" : "border-slate-100"}`}>
        <h4 className={`text-xs font-semibold uppercase tracking-wider mb-2 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
          Projects:
        </h4>
        <ul className="space-y-1.5 text-xs">
          {projects.map((project, idx) => (
            <li
              key={idx}
              className={`p-2 rounded-lg border transition-colors ${
                isDark
                  ? "bg-slate-950 border-slate-800/80 text-slate-300"
                  : "bg-slate-50 border-slate-200 text-slate-700"
              }`}
            >
              <span className={`font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>
                {project.title}:{" "}
              </span>
              <span>{project.desc}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
