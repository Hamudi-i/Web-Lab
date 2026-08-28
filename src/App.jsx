import React, { useState } from "react";
import Contact from "./components/Contact";
import LogIn from "./components/LogIn";
import ApiDemo from "./components/ApiDemo";
import ThemeToggler from "./components/ThemeToggler";

export default function App() {
  const [activeTab, setActiveTab] = useState("login");
  const [isDark, setIsDark] = useState(true);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const fakeProjects = [
    { title: "Northstar Commerce", desc: "Luxury storefront experience for modern shoppers" },
    { title: "Harbor Notes", desc: "A soft, focused journal built for reflection" },
    { title: "Noir Canvas", desc: "A curated portfolio for visual storytellers" },
  ];

  const profiles = [
    {
      name: "Maya Chen",
      username: "maya",
      password: "maya2026",
      email: "maya@northstar.studio",
      phone: "+1 (415) 555-0142",
      profile_picture: "/Picture1.png",
    },
    {
      name: "Leo Martins",
      username: "leo",
      password: "leo2026",
      email: "leo@northstar.studio",
      phone: "+1 (206) 555-0189",
      profile_picture: "/Picture2.png",
    },
    {
      name: "Aisha Rahman",
      username: "aisha",
      password: "aisha2026",
      email: "aisha@northstar.studio",
      phone: "+1 (312) 555-0107",
      profile_picture: "/Picture3.png",
    },
    {
      name: "Theo Brooks",
      username: "theo",
      password: "theo2026",
      email: "theo@northstar.studio",
      phone: "+1 (646) 555-0139",
      profile_picture: "/Picture1.png",
    },
  ];

  const tabButtonClasses = (tab) =>
    `rounded-xl px-3 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition-all duration-200 ${
      activeTab === tab
        ? "bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/20"
        : isDark
          ? "text-slate-300 hover:bg-slate-800 hover:text-white"
          : "text-slate-600 hover:bg-slate-200 hover:text-slate-900"
    }`;

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-200 ${
        isDark ? "bg-[#090d18] text-slate-100" : "bg-[#f4f7fb] text-slate-900"
      }`}
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <header
          className={`rounded-[28px] border px-4 py-4 shadow-[0_20px_60px_rgba(15,23,42,0.18)] backdrop-blur-sm sm:px-6 ${
            isDark
              ? "border-slate-800 bg-slate-900/80"
              : "border-slate-200 bg-white/80"
          }`}
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 text-lg font-black text-white shadow-lg shadow-violet-500/30">
                N
              </div>
              <div>
                <p className={`text-[10px] font-medium uppercase tracking-[0.28em] ${isDark ? "text-violet-300" : "text-violet-600"}`}>
                  Some studio
                </p>
                <h1 className={`text-lg font-black tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
                  I will add the name later
                </h1>
              </div>
            </div>

            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <div
                className={`flex items-center gap-1 rounded-2xl border p-1.5 ${
                  isDark ? "border-slate-800 bg-slate-950/80" : "border-slate-200 bg-slate-100"
                }`}
              >
                <button onClick={() => setActiveTab("login")} className={tabButtonClasses("login")}>
                  {isLoggedIn && currentUser ? `Hi ${currentUser.name.split(" ")[0]}` : "Login"}
                </button>
                <button onClick={() => setActiveTab("profiles")} className={tabButtonClasses("profiles")}>
                  Team
                </button>
                <button onClick={() => setActiveTab("api")} className={tabButtonClasses("api")}>
                  Feed
                </button>
              </div>

              <ThemeToggler isDark={isDark} setIsDark={setIsDark} />
            </div>
          </div>
        </header>

        <main className="mt-8 pb-10">
          {activeTab === "login" && (
            <div className="mx-auto max-w-6xl">
              <div className="mb-8 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
                <div
                  className={`rounded-[28px] border p-6 shadow-[0_20px_50px_rgba(15,23,42,0.18)] ${
                    isDark ? "border-slate-800 bg-slate-900/70" : "border-slate-200 bg-white/80"
                  }`}
                >
                  <p className={`mb-3 text-xs font-semibold uppercase tracking-[0.26em] ${isDark ? "text-violet-300" : "text-violet-600"}`}>
                    Studio access
                  </p>
                  <h2 className={`text-3xl font-black tracking-tight sm:text-4xl ${isDark ? "text-white" : "text-slate-900"}`}>
                    Build brighter ideas, faster.
                  </h2>
                  <p className={`mt-4 max-w-xl text-sm leading-6 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                    Welcome to the Northstar workspace. Sign in with the team profile below to explore the latest product concepts and project updates.
                  </p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {[
                      { value: "12", label: "Active projects" },
                      { value: "4", label: "Creative leads" },
                      { value: "96%", label: "Client satisfaction" },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className={`rounded-2xl border p-4 ${
                          isDark ? "border-slate-800 bg-slate-950/70" : "border-slate-200 bg-slate-50"
                        }`}
                      >
                        <div className="text-2xl font-black text-violet-500">{stat.value}</div>
                        <div className={`mt-1 text-[11px] uppercase tracking-[0.18em] ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className={`rounded-[28px] border p-5 ${
                    isDark
                      ? "border-slate-800 bg-gradient-to-br from-violet-500/10 via-slate-900 to-cyan-500/10"
                      : "border-slate-200 bg-gradient-to-br from-violet-100 via-white to-cyan-100"
                  }`}
                >
                  <p className={`text-xs font-semibold uppercase tracking-[0.24em] ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                    Quick note
                  </p>
                  <div className={`mt-4 rounded-2xl border p-4 ${isDark ? "border-slate-800 bg-slate-950/60" : "border-slate-200 bg-white/70"}`}>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-violet-500">Spring campaign</span>
                      <span className={`rounded-full px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${isDark ? "bg-emerald-500/10 text-emerald-300" : "bg-emerald-100 text-emerald-700"}`}>
                        On track
                      </span>
                    </div>
                    <p className={`mt-3 text-sm leading-6 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                      Launch assets are ready for review across product, design, and customer experience teams.
                    </p>
                  </div>
                </div>
              </div>

              <LogIn
                isLoggedIn={isLoggedIn}
                setIsLoggedIn={setIsLoggedIn}
                currentUser={currentUser}
                setCurrentUser={setCurrentUser}
                profiles={profiles}
                projects={fakeProjects}
                isDark={isDark}
              />
            </div>
          )}

          {activeTab === "profiles" && (
            <div className="mx-auto max-w-6xl">
              <div className="mb-8 text-center">
                <p className={`text-xs font-semibold uppercase tracking-[0.28em] ${isDark ? "text-violet-300" : "text-violet-600"}`}>
                  Team directory
                </p>
                <h2 className={`mt-3 text-3xl font-black tracking-tight sm:text-4xl ${isDark ? "text-white" : "text-slate-900"}`}>
                  Meet the people behind the work
                </h2>
                <p className={`mx-auto mt-4 max-w-2xl text-sm leading-6 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                  Every profile includes a dedicated workspace and project portfolio. Use each login on the access page to preview the experience.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                {profiles.map((profile, index) => (
                  <Contact
                    key={index}
                    name={profile.name}
                    username={profile.username}
                    email={profile.email}
                    phone={profile.phone}
                    password={profile.password}
                    profile_picture={profile.profile_picture}
                    projects={fakeProjects}
                    isDark={isDark}
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === "api" && (
            <div className="mx-auto max-w-6xl">
              <ApiDemo isDark={isDark} />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
