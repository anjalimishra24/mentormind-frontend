import Sidebar from "../components/layout/Sidebar";

function SettingsPage() {

  return (
    <div className="relative flex h-screen overflow-hidden bg-[#020617]">

      {/* BACKGROUND */}

      <div className="absolute inset-0 bg-gradient-to-br from-[#050816] via-[#020617] to-black" />

      <div className="absolute top-[-250px] left-[-200px] w-[700px] h-[700px] bg-violet-700 opacity-20 blur-[180px] rounded-full" />

      <div className="absolute bottom-[-250px] right-[-200px] w-[700px] h-[700px] bg-blue-600 opacity-20 blur-[180px] rounded-full" />

      {/* PLANET */}

      <div className="absolute top-24 right-24 w-40 h-40 rounded-full bg-gradient-to-br from-slate-300 via-violet-300 to-slate-900 opacity-60 shadow-[0_0_60px_rgba(255,255,255,0.2)]" />

      {/* STARS */}

      <div className="absolute top-20 left-1/3 w-2 h-2 bg-white rounded-full animate-pulse"></div>

      <div className="absolute bottom-40 right-1/3 w-2 h-2 bg-violet-300 rounded-full animate-ping"></div>

      {/* MAIN */}

      <div className="relative z-10 flex w-full">

        {/* SIDEBAR */}

        <Sidebar />

        {/* CONTENT */}

        <div className="flex-1 overflow-y-auto">

          {/* HEADER */}

          <div className="h-24 border-b border-white/10 flex items-center px-10 bg-black/10 backdrop-blur-xl">

            <div>

              <h1 className="text-4xl font-bold text-white">
                Settings
              </h1>

              <p className="text-slate-400 mt-1">
                Manage your AI workspace preferences
              </p>

            </div>

          </div>

          {/* SETTINGS CONTENT */}

          <div className="p-10 grid grid-cols-1 xl:grid-cols-2 gap-8">

            {/* PROFILE CARD */}

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

              <h2 className="text-2xl font-bold text-white mb-8">
                Profile Settings
              </h2>

              <div className="flex items-center gap-5 mb-8">

                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-white text-3xl font-bold">

                  A

                </div>

                <div>

                  <h3 className="text-white text-xl font-semibold">
                    Anjali Mishra
                  </h3>

                  <p className="text-slate-400">
                    anjali@gmail.com
                  </p>

                </div>

              </div>

              <div className="space-y-5">

                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-violet-500"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-violet-500"
                />

                <button className="bg-violet-600 hover:bg-violet-700 transition px-6 py-4 rounded-2xl text-white font-medium">
                  Save Changes
                </button>

              </div>

            </div>

            {/* AI SETTINGS */}

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

              <h2 className="text-2xl font-bold text-white mb-8">
                AI Preferences
              </h2>

              <div className="space-y-6">

                <div className="flex items-center justify-between bg-black/20 px-5 py-5 rounded-2xl">

                  <div>

                    <h3 className="text-white font-medium">
                      Viva Preparation Mode
                    </h3>

                    <p className="text-slate-400 text-sm">
                      Enable syllabus-based viva intelligence
                    </p>

                  </div>

                  <div className="w-14 h-8 bg-violet-600 rounded-full flex items-center px-1">

                    <div className="w-6 h-6 bg-white rounded-full ml-auto"></div>

                  </div>

                </div>

                <div className="flex items-center justify-between bg-black/20 px-5 py-5 rounded-2xl">

                  <div>

                    <h3 className="text-white font-medium">
                      AI Voice Assistant
                    </h3>

                    <p className="text-slate-400 text-sm">
                      Enable AI voice interactions
                    </p>

                  </div>

                  <div className="w-14 h-8 bg-slate-700 rounded-full flex items-center px-1">

                    <div className="w-6 h-6 bg-white rounded-full"></div>

                  </div>

                </div>

                <div className="flex items-center justify-between bg-black/20 px-5 py-5 rounded-2xl">

                  <div>

                    <h3 className="text-white font-medium">
                      Smart Notifications
                    </h3>

                    <p className="text-slate-400 text-sm">
                      Weekly AI learning reports
                    </p>

                  </div>

                  <div className="w-14 h-8 bg-violet-600 rounded-full flex items-center px-1">

                    <div className="w-6 h-6 bg-white rounded-full ml-auto"></div>

                  </div>

                </div>

              </div>

            </div>

            {/* SUBSCRIPTION */}

            <div className="bg-gradient-to-r from-violet-600/20 to-pink-600/20 border border-violet-500/20 rounded-3xl p-8 backdrop-blur-xl xl:col-span-2">

              <div className="flex items-center justify-between flex-wrap gap-6">

                <div>

                  <h2 className="text-3xl font-bold text-white">
                    MentorMind Pro
                  </h2>

                  <p className="text-slate-300 mt-2">
                    Unlock advanced AI interview intelligence and analytics.
                  </p>

                </div>

                <button className="bg-violet-600 hover:bg-violet-700 transition px-8 py-4 rounded-2xl text-white font-semibold shadow-[0_0_25px_rgba(139,92,246,0.4)]">

                  Upgrade Plan

                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default SettingsPage;