import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

import Sidebar from "../components/layout/Sidebar";

function AnalyticsPage() {

  const interviewData = [
    {
      name: "React",
      score: 82,
    },
    {
      name: "Node",
      score: 74,
    },
    {
      name: "DBMS",
      score: 69,
    },
    {
      name: "Docker",
      score: 58,
    },
    {
      name: "Jenkins",
      score: 64,
    },
  ];

  const vivaData = [
    {
      name: "Strong",
      value: 65,
    },
    {
      name: "Weak",
      value: 35,
    },
  ];

  const progressData = [
    {
      day: "Mon",
      sessions: 2,
    },
    {
      day: "Tue",
      sessions: 3,
    },
    {
      day: "Wed",
      sessions: 4,
    },
    {
      day: "Thu",
      sessions: 5,
    },
    {
      day: "Fri",
      sessions: 6,
    },
    {
      day: "Sat",
      sessions: 4,
    },
    {
      day: "Sun",
      sessions: 7,
    },
  ];

  const COLORS = ["#8b5cf6", "#ec4899"];

  return (
    <div className="relative flex h-screen overflow-hidden bg-[#020617]">

      {/* BACKGROUND */}

      <div className="absolute inset-0 bg-gradient-to-br from-[#050816] via-[#020617] to-black" />

      <div className="absolute top-[-300px] left-[-200px] w-[700px] h-[700px] bg-violet-700 opacity-20 blur-[180px] rounded-full" />

      <div className="absolute bottom-[-250px] right-[-200px] w-[700px] h-[700px] bg-blue-600 opacity-20 blur-[180px] rounded-full" />

      <div className="absolute top-[40%] left-[45%] w-[400px] h-[400px] bg-pink-500 opacity-10 blur-[150px] rounded-full" />

      {/* PLANET */}

      <div className="absolute top-16 right-24 w-40 h-40 rounded-full bg-gradient-to-br from-slate-300 via-violet-300 to-slate-900 opacity-60 shadow-[0_0_60px_rgba(255,255,255,0.2)]" />

      {/* STARS */}

      <div className="absolute top-20 left-20 w-2 h-2 bg-white rounded-full animate-pulse"></div>

      <div className="absolute top-52 left-1/3 w-2 h-2 bg-violet-300 rounded-full animate-ping"></div>

      <div className="absolute bottom-40 right-20 w-2 h-2 bg-blue-300 rounded-full animate-pulse"></div>

      <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-pink-300 rounded-full animate-ping"></div>

      {/* MAIN */}

      <div className="relative z-10 flex w-full">

        {/* SIDEBAR */}

        <Sidebar />

        {/* CONTENT */}

        <div className="flex-1 overflow-y-auto">

          {/* HEADER */}

          <div className="h-24 border-b border-white/10 flex items-center justify-between px-10 bg-black/10 backdrop-blur-xl">

            <div>

              <h1 className="text-4xl font-bold text-white">
                Analytics Dashboard
              </h1>

              <p className="text-slate-400 mt-1">
                AI Performance & Learning Intelligence
              </p>

            </div>

            <div className="bg-violet-600/20 text-violet-300 px-5 py-3 rounded-2xl border border-violet-500/20 backdrop-blur-xl">
              AI Tracking Active
            </div>

          </div>

          {/* STATS CARDS */}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 p-10">

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

              <p className="text-slate-400 text-sm">
                Total Sessions
              </p>

              <h2 className="text-4xl font-bold text-white mt-3">
                128
              </h2>

            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

              <p className="text-slate-400 text-sm">
                Viva Accuracy
              </p>

              <h2 className="text-4xl font-bold text-violet-400 mt-3">
                86%
              </h2>

            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

              <p className="text-slate-400 text-sm">
                Interview Score
              </p>

              <h2 className="text-4xl font-bold text-blue-400 mt-3">
                74%
              </h2>

            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

              <p className="text-slate-400 text-sm">
                Coding Rank
              </p>

              <h2 className="text-4xl font-bold text-pink-400 mt-3">
                #12
              </h2>

            </div>

          </div>

          {/* CHARTS */}

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 px-10 pb-10">

            {/* BAR CHART */}

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl h-[400px]">

              <h2 className="text-2xl font-bold text-white mb-6">
                Interview Topic Scores
              </h2>

              <ResponsiveContainer width="100%" height="85%">

                <BarChart data={interviewData}>

                  <XAxis dataKey="name" stroke="#94a3b8" />

                  <YAxis stroke="#94a3b8" />

                  <Tooltip />

                  <Bar
                    dataKey="score"
                    radius={[10, 10, 0, 0]}
                    fill="#8b5cf6"
                  />

                </BarChart>

              </ResponsiveContainer>

            </div>

            {/* PIE CHART */}

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl h-[400px]">

              <h2 className="text-2xl font-bold text-white mb-6">
                Viva Strength Analysis
              </h2>

              <ResponsiveContainer width="100%" height="85%">

                <PieChart>

                  <Pie
                    data={vivaData}
                    cx="50%"
                    cy="50%"
                    outerRadius={120}
                    dataKey="value"
                    label
                  >

                    {vivaData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}

                  </Pie>

                  <Tooltip />

                </PieChart>

              </ResponsiveContainer>

            </div>

            {/* LINE CHART */}

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl h-[400px] xl:col-span-2">

              <h2 className="text-2xl font-bold text-white mb-6">
                Weekly Practice Progress
              </h2>

              <ResponsiveContainer width="100%" height="85%">

                <LineChart data={progressData}>

                  <XAxis dataKey="day" stroke="#94a3b8" />

                  <YAxis stroke="#94a3b8" />

                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="sessions"
                    stroke="#8b5cf6"
                    strokeWidth={4}
                  />

                </LineChart>

              </ResponsiveContainer>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AnalyticsPage;