import { useState } from "react";

import { Link, useLocation } from "react-router-dom";

import {
  FiMessageSquare,
  FiGrid,
  FiBarChart2,
  FiSettings,
  FiPlus,
  FiMenu,
  FiX,
} from "react-icons/fi";

function Sidebar() {

  const location = useLocation();

  const [open, setOpen] = useState(false);

  const menuItems = [
    {
      name: "Interviews",
      icon: <FiMessageSquare size={20} />,
      path: "/chat",
    },
    {
      name: "Dashboard",
      icon: <FiGrid size={20} />,
      path: "/",
    },
    {
      name: "Analytics",
      icon: <FiBarChart2 size={20} />,
      path: "/analytics",
    },
    {
      name: "Settings",
      icon: <FiSettings size={20} />,
      path: "/settings",
    },
  ];

  return (

    <>
      {/* MOBILE BUTTON */}

      <button
        onClick={() => setOpen(true)}
        className="lg:hidden fixed top-5 left-5 z-50 w-11 h-11 rounded-xl bg-black/40 border border-white/10 backdrop-blur-xl flex items-center justify-center text-white"
      >

        <FiMenu size={22} />

      </button>

      {/* OVERLAY */}

      {open && (

        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
        />

      )}

      {/* SIDEBAR */}

      <div
        className={`fixed lg:relative z-50 lg:z-10 top-0 left-0 h-screen w-[270px] bg-[#050816]/90 border-r border-white/10 backdrop-blur-2xl flex flex-col justify-between transition-all duration-300 ${
          open
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >

        {/* GLOW */}

        <div className="absolute top-[-120px] left-[-120px] w-[280px] h-[280px] bg-violet-600 opacity-20 blur-[120px] rounded-full" />

        {/* CONTENT */}

        <div className="relative z-10">

          {/* LOGO */}

          <div className="flex items-center justify-between px-6 pt-8">

            <div>

              <h1 className="text-3xl font-bold text-white tracking-tight">
                MentorMind
              </h1>

              <p className="text-slate-500 text-xs mt-1">
                AI Workspace
              </p>

            </div>

            {/* CLOSE */}

            <button
              onClick={() => setOpen(false)}
              className="lg:hidden w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white"
            >

              <FiX size={20} />

            </button>

          </div>

          {/* BUTTON */}

          <div className="px-5 mt-8">

            <Link
              to="/chat"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-3 w-full bg-gradient-to-r from-violet-600 to-purple-500 hover:opacity-90 transition py-3 rounded-2xl text-white text-sm font-medium shadow-[0_0_25px_rgba(139,92,246,0.35)]"
            >

              <FiPlus size={18} />

              New Session

            </Link>

          </div>

          {/* MENU */}

          <div className="mt-8 px-4 flex flex-col gap-2">

            {menuItems.map((item, index) => (

              <Link
                key={index}
                to={item.path}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 border text-sm ${
                  location.pathname === item.path
                    ? "bg-violet-600/20 border-violet-500/20 text-white"
                    : "border-transparent text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >

                {item.icon}

                <span>
                  {item.name}
                </span>

              </Link>

            ))}

          </div>

          {/* RECENT */}

          <div className="mt-10 px-5">

            <p className="text-slate-500 text-xs tracking-[3px] mb-4">
              RECENT
            </p>

            <div className="space-y-3">

              <div className="bg-white/5 hover:bg-white/10 transition rounded-2xl p-4 cursor-pointer border border-white/5">

                <p className="text-white text-sm">
                  React Interview
                </p>

                <p className="text-slate-500 text-xs mt-1">
                  Frontend preparation
                </p>

              </div>

              <div className="bg-white/5 hover:bg-white/10 transition rounded-2xl p-4 cursor-pointer border border-white/5">

                <p className="text-white text-sm">
                  DevOps Viva
                </p>

                <p className="text-slate-500 text-xs mt-1">
                  Docker & Jenkins
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* PROFILE */}

        <div className="relative z-10 p-5">

          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-3 backdrop-blur-xl">

            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-white font-bold text-sm shadow-[0_0_15px_rgba(139,92,246,0.4)]">

              A

            </div>

            <div>

              <p className="text-white text-sm font-medium">
                Anjali
              </p>

              <p className="text-slate-400 text-xs">
                Pro Plan
              </p>

            </div>

          </div>

        </div>

      </div>

    </>
  );
}

export default Sidebar;