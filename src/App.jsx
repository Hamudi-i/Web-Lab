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
    { title: "Movie Streaming App", desc: "Watch your favourite movies online" },
    { title: "E-Commerce Store", desc: "Online shopping cart with React" },
    { title: "Portfolio Website", desc: "Personal developer portfolio" },
  ];

  const profiles = [
    {
      name: "Robel Yitbarek",
      username: "robel",
      password: "robel123",
      email: "robelhilcoe1995@gmail.com",
      phone: "+251-911-234-567",
      profile_picture: "/Picture1.png",
    },
    {
      name: "Dawit Bekele",
      username: "dawit",
      password: "dawit123",
      email: "dawitbekele@gmail.com",
      phone: "+251-922-345-678",
      profile_picture: "/Picture2.png",
    },
    {
      name: "Abel Belay",
      username: "abel",
      password: "abel123",
      email: "abel1234@yahoo.com",
      phone: "+251-977-484-623",
      profile_picture: "/Picture3.png",
    },
    {
      name: "Betel Befekadu",
      username: "betel",
      password: "betel123",
      email: "betel@gmail.com",
      phone: "+251-977-484-6233",
      profile_picture: "/Picture1.png",
    },
  ];

  return (
    <div
      className={`min-h-screen flex flex-col font-sans transition-colors duration-200 ${isDark ? "bg-slate-950 text-slate-100" : "bg-slate-100 text-slate-900"
        }`}
    >
      <header
        className={`px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 border-b transition-colors ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
          }`}
      >
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white text-sm shadow-md">
            W2
          </div>
          <h1 className={`text-base font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
            Web II
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <div
            className={`flex items-center p-1 rounded-lg border transition-colors ${isDark ? "bg-slate-950 border-slate-800" : "bg-slate-100 border-slate-300"
              }`}
          >
            <button
              onClick={() => setActiveTab("login")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${activeTab === "login"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : isDark
                    ? "text-slate-400 hover:text-slate-200"
                    : "text-slate-600 hover:text-slate-900"
                }`}
            >
              {isLoggedIn && currentUser ? `👤 ${currentUser.name.split(" ")[0]} (Logged In)` : "Login"}
            </button>
            <button
              onClick={() => setActiveTab("profiles")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${activeTab === "profiles"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : isDark
                    ? "text-slate-400 hover:text-slate-200"
                    : "text-slate-600 hover:text-slate-900"
                }`}
            >
              Profiles & Projects
            </button>
            <button
              onClick={() => setActiveTab("api")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${activeTab === "api"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : isDark
                    ? "text-slate-400 hover:text-slate-200"
                    : "text-slate-600 hover:text-slate-900"
                }`}
            >
              API Calling
            </button>
          </div>

          <ThemeToggler isDark={isDark} setIsDark={setIsDark} />
        </div>
      </header>

      <main className="flex-1 p-6">
        {activeTab === "login" && (
          <LogIn
            isLoggedIn={isLoggedIn}
            setIsLoggedIn={setIsLoggedIn}
            currentUser={currentUser}
            setCurrentUser={setCurrentUser}
            profiles={profiles}
            projects={fakeProjects}
            isDark={isDark}
          />
        )}

        {activeTab === "profiles" && (
          <div className="max-w-6xl mx-auto">
            <h2 className={`text-2xl font-bold text-center mb-2 ${isDark ? "text-white" : "text-slate-900"}`}>
              User Profiles & Practice Projects
            </h2>
            <p className={`text-center text-xs mb-6 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
              Each profile has its own password and shared projects. You can use their credentials on the Login tab.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
          <ApiDemo isDark={isDark} />
        )}
      </main>
    </div>
  );
}
