import React, { useState } from "react";

export default function LogIn({
  isLoggedIn,
  setIsLoggedIn,
  currentUser,
  setCurrentUser,
  profiles = [],
  projects = [],
  isDark = true,
}) {
  const [usernameInput, setUsernameInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const inputTrimmed = usernameInput.trim().toLowerCase();
    const passwordTrimmed = passwordInput.trim();

    const foundProfile = (profiles || []).find((p) => {
      const matchUsername = p.username && p.username.toLowerCase() === inputTrimmed;
      const matchEmail = p.email && p.email.toLowerCase() === inputTrimmed;
      const matchName = p.name && p.name.toLowerCase() === inputTrimmed;
      const matchPassword = p.password === passwordTrimmed;

      return (matchUsername || matchEmail || matchName) && matchPassword;
    });

    if (foundProfile) {
      if (setCurrentUser) setCurrentUser(foundProfile);
      if (setIsLoggedIn) setIsLoggedIn(true);
      setError("");
    } else {
      setError("Invalid username or password. Please use a registered profile from the team list.");
    }
  };

  const handleLogout = () => {
    if (setIsLoggedIn) setIsLoggedIn(false);
    if (setCurrentUser) setCurrentUser(null);
    setUsernameInput("");
    setPasswordInput("");
    setError("");
  };

  if (isLoggedIn && currentUser) {
    return (
      <div
        className={`mx-auto max-w-2xl rounded-[28px] border p-6 shadow-[0_20px_60px_rgba(15,23,42,0.2)] transition-colors ${
          isDark ? "border-slate-800 bg-slate-900/80 text-slate-100" : "border-slate-200 bg-white text-slate-900"
        }`}
      >
        <div className={`mb-6 flex flex-col gap-3 border-b pb-4 sm:flex-row sm:items-center sm:justify-between ${isDark ? "border-slate-800" : "border-slate-200"}`}>
          <div>
            <p className={`text-[10px] font-semibold uppercase tracking-[0.24em] ${isDark ? "text-violet-300" : "text-violet-600"}`}>
              Profile active
            </p>
            <h2 className="text-2xl font-black tracking-tight">Logged in</h2>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-xl bg-gradient-to-r from-rose-500 to-red-500 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:brightness-110"
          >
            Log out
          </button>
        </div>

        <div
          className={`flex flex-col items-center gap-5 rounded-[24px] border p-5 sm:flex-row sm:items-start ${
            isDark ? "border-slate-800 bg-slate-950/60" : "border-slate-200 bg-slate-50"
          }`}
        >
          <img
            src={currentUser.profile_picture}
            alt={currentUser.name}
            className="h-20 w-20 rounded-full border-2 border-violet-500 object-cover shadow-lg shadow-violet-500/20"
          />
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-2xl font-black tracking-tight">{currentUser.name}</h3>
            {currentUser.username && (
              <p className="text-xs font-mono font-semibold text-violet-500">@{currentUser.username}</p>
            )}
            <p className={`text-sm ${isDark ? "text-slate-300" : "text-slate-600"}`}>
              ✉️ {currentUser.email}
            </p>
            <p className={`text-sm font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`}>
              ☎️ {currentUser.phone}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <h4 className={`mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            Assigned projects
          </h4>
          <div className="space-y-3">
            {(projects || []).map((project, idx) => (
              <div
                key={idx}
                className={`flex items-center justify-between gap-3 rounded-2xl border p-4 ${
                  isDark ? "border-slate-800 bg-slate-950/60 text-slate-300" : "border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                <div>
                  <h5 className={`text-base font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
                    {project.title}
                  </h5>
                  <p className={`mt-1 text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                    {project.desc}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                    isDark ? "bg-violet-500/10 text-violet-300" : "bg-violet-100 text-violet-700"
                  }`}
                >
                  active
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`mx-auto max-w-xl rounded-[28px] border p-6 shadow-[0_20px_60px_rgba(15,23,42,0.2)] transition-colors ${
        isDark ? "border-slate-800 bg-slate-900/80 text-slate-100" : "border-slate-200 bg-white text-slate-900"
      }`}
    >
      <div className="mb-6 text-center">
        <p className={`text-[10px] font-semibold uppercase tracking-[0.28em] ${isDark ? "text-violet-300" : "text-violet-600"}`}>
          Access portal
        </p>
        <h2 className="mt-2 text-3xl font-black tracking-tight">Welcome back</h2>
        <p className={`mt-2 text-sm ${isDark ? "text-slate-300" : "text-slate-600"}`}>
          Sign in with an approved team profile.
        </p>
      </div>

      {error && (
        <div className="mb-4 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-3 text-left text-sm text-rose-300">
          ⚠️ {error}
        </div>
      )}

      <form onSubmit={handleLogin} className="flex flex-col gap-4 text-left">
        <div className="flex flex-col gap-2">
          <label className={`text-xs font-semibold uppercase tracking-[0.18em] ${isDark ? "text-slate-300" : "text-slate-700"}`}>
            Username or email
          </label>
          <input
            type="text"
            required
            placeholder="maya or maya@northstar.studio"
            value={usernameInput}
            onChange={(e) => setUsernameInput(e.target.value)}
            className={`rounded-2xl border px-4 py-3 text-sm outline-none transition focus:border-violet-500 ${
              isDark
                ? "border-slate-700 bg-slate-950 text-white placeholder:text-slate-500"
                : "border-slate-300 bg-slate-50 text-slate-900 placeholder:text-slate-400"
            }`}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className={`text-xs font-semibold uppercase tracking-[0.18em] ${isDark ? "text-slate-300" : "text-slate-700"}`}>
            Password
          </label>
          <input
            type="password"
            required
            placeholder="Enter your password"
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            className={`rounded-2xl border px-4 py-3 text-sm outline-none transition focus:border-violet-500 ${
              isDark
                ? "border-slate-700 bg-slate-950 text-white placeholder:text-slate-500"
                : "border-slate-300 bg-slate-50 text-slate-900 placeholder:text-slate-400"
            }`}
          />
        </div>

        <button
          type="submit"
          className="mt-2 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 px-4 py-3 text-sm font-bold uppercase tracking-[0.14em] text-white shadow-lg shadow-violet-500/20 transition hover:brightness-110"
        >
          Sign in
        </button>
      </form>

      {profiles && profiles.length > 0 && (
        <div className={`mt-6 border-t pt-4 ${isDark ? "border-slate-800" : "border-slate-200"}`}>
          <p className={`mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            Available profiles
          </p>
          <div className="space-y-2">
            {profiles.map((p, idx) => (
              <div
                key={idx}
                onClick={() => {
                  setUsernameInput(p.username || p.email);
                  setPasswordInput(p.password);
                  setError("");
                }}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl border p-3 text-xs transition hover:border-violet-500/50 ${
                  isDark
                    ? "border-slate-800 bg-slate-950/60 text-slate-300 hover:text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:text-violet-700"
                }`}
                title="Click to autofill"
              >
                <span>
                  👤 <strong>{p.name}</strong> ({p.username || p.email})
                </span>
                <span className={`font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                  {p.password}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}