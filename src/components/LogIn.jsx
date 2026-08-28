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
      setError("Invalid username or password! Login is only available for registered profiles.");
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
        className={`max-w-xl mx-auto rounded-2xl p-6 shadow-xl text-left mt-6 border transition-colors ${
          isDark
            ? "bg-slate-900 border-slate-800 text-slate-100"
            : "bg-white border-slate-200 text-slate-900 shadow-slate-200/60"
        }`}
      >
        <div className={`flex items-center justify-between pb-4 border-b mb-6 ${isDark ? "border-slate-800" : "border-slate-100"}`}>
          <h2 className="text-xl font-bold">Logged In User Profile</h2>
          <button
            onClick={handleLogout}
            className="px-4 py-1.5 bg-red-600 hover:bg-red-500 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
          >
            Log Out
          </button>
        </div>

        <div
          className={`flex flex-col sm:flex-row items-center sm:items-start gap-5 mb-6 p-4 rounded-xl border transition-colors ${
            isDark
              ? "bg-slate-950 border-slate-800"
              : "bg-slate-50 border-slate-200"
          }`}
        >
          <img
            src={currentUser.profile_picture}
            alt={currentUser.name}
            className="w-20 h-20 rounded-full object-cover border-2 border-indigo-500 shadow-md bg-slate-800"
          />
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl font-bold">{currentUser.name}</h3>
            {currentUser.username && (
              <p className="text-xs text-indigo-500 font-mono">@{currentUser.username}</p>
            )}
            <p className={`text-xs ${isDark ? "text-slate-300" : "text-slate-600"}`}>
              📧 {currentUser.email}
            </p>
            <p className={`text-xs font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`}>
              📞 {currentUser.phone}
            </p>
          </div>
        </div>

        <div className="pt-2">
          <h4 className={`text-xs font-semibold uppercase tracking-wider mb-3 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            Assigned Projects:
          </h4>
          <div className="space-y-2">
            {(projects || []).map((project, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-lg border flex justify-between items-center transition-colors ${
                  isDark
                    ? "bg-slate-950 border-slate-800 text-slate-300"
                    : "bg-slate-50 border-slate-200 text-slate-700"
                }`}
              >
                <div>
                  <h5 className={`text-sm font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>
                    {project.title}
                  </h5>
                  <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                    {project.desc}
                  </p>
                </div>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded font-semibold ${
                    isDark
                      ? "bg-indigo-950 text-indigo-300 border border-indigo-800/60"
                      : "bg-indigo-100 text-indigo-700 border border-indigo-200"
                  }`}
                >
                  Active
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
      className={`max-w-md mx-auto rounded-2xl p-6 shadow-xl mt-6 border transition-colors ${
        isDark
          ? "bg-slate-900 border-slate-800 text-slate-100"
          : "bg-white border-slate-200 text-slate-900 shadow-slate-200/60"
      }`}
    >
      <h2 className="text-2xl font-bold text-center mb-1">User Login</h2>
      <p className={`text-center text-xs mb-6 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
        Login is restricted to registered profile credentials.
      </p>

      {error && (
        <div className="mb-4 p-3 bg-red-950/60 border border-red-800 rounded-xl text-red-300 text-xs text-left">
          ⚠️ {error}
        </div>
      )}

      <form onSubmit={handleLogin} className="flex flex-col gap-4 text-left">
        <div className="flex flex-col gap-1">
          <label className={`text-xs font-semibold ${isDark ? "text-slate-300" : "text-slate-700"}`}>
            Username or Email
          </label>
          <input
            type="text"
            required
            placeholder="e.g. robel or Person1@gmail.com"
            value={usernameInput}
            onChange={(e) => setUsernameInput(e.target.value)}
            className={`p-2.5 rounded-lg border text-sm focus:outline-none focus:border-indigo-500 ${
              isDark
                ? "bg-slate-950 border-slate-700 text-white placeholder-slate-500"
                : "bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400"
            }`}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className={`text-xs font-semibold ${isDark ? "text-slate-300" : "text-slate-700"}`}>
            Password
          </label>
          <input
            type="password"
            required
            placeholder="Enter password..."
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            className={`p-2.5 rounded-lg border text-sm focus:outline-none focus:border-indigo-500 ${
              isDark
                ? "bg-slate-950 border-slate-700 text-white placeholder-slate-500"
                : "bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400"
            }`}
          />
        </div>

        <button
          type="submit"
          className="mt-2 py-2.5 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-colors cursor-pointer shadow-md shadow-indigo-600/20"
        >
          Sign In
        </button>
      </form>

      {profiles && profiles.length > 0 && (
        <div className={`mt-6 pt-4 border-t text-left ${isDark ? "border-slate-800" : "border-slate-100"}`}>
          <p className={`text-[11px] font-semibold mb-2 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            Available Profile Credentials (click to fill):
          </p>
          <div className="space-y-1.5">
            {profiles.map((p, idx) => (
              <div
                key={idx}
                onClick={() => {
                  setUsernameInput(p.username || p.email);
                  setPasswordInput(p.password);
                  setError("");
                }}
                className={`text-[11px] p-2 rounded border cursor-pointer transition-colors flex justify-between items-center ${
                  isDark
                    ? "bg-slate-950 border-slate-800/80 hover:border-indigo-500/50 text-slate-300 hover:text-white"
                    : "bg-slate-50 border-slate-200 hover:border-indigo-400 text-slate-700 hover:text-indigo-600"
                }`}
                title="Click to autofill"
              >
                <span>
                  👤 <strong>{p.name}</strong> ({p.username || p.email})
                </span>
                <span className={`font-mono text-[10px] ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                  pass: {p.password}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}