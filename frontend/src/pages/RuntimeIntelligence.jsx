// src/pages/RuntimeIntelligence.jsx

import { useState } from "react";

import RuntimeDashboard from "../components/runtime/RuntimeDashboard";
import LatencyChart from "../components/runtime/LatencyChart";
import TokenUsageChart from "../components/runtime/TokenUsageChart";
import ModelRouting from "../components/runtime/ModelRouting";
import ActivityLogs from "../components/runtime/ActivityLogs";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "analytics", label: "Analytics" },
  { id: "routing", label: "AI Routing" },
  { id: "logs", label: "Runtime Logs" },
];

function LiveDot() {
  return (
    <span className="flex items-center gap-1.5">
      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
      <span className="text-xs text-gray-400">Live</span>
    </span>
  );
}

export default function RuntimeIntelligence() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      <div className="max-w-6xl mx-auto px-6 py-8">

        {/* Header */}
        <div className="flex items-start justify-between mb-6">

          <div>

            <h1 className="text-2xl font-bold text-white">
              CascadeFlow Runtime Intelligence
            </h1>

            <p className="text-sm text-gray-400 mt-1">
              MentorMind AI Monitoring · Global Runtime Analytics
            </p>

          </div>

          <div className="flex items-center gap-3">

            <LiveDot />

            <span className="text-xs px-3 py-1 rounded-full bg-green-900/40 text-green-400 border border-green-800">
              All systems nominal
            </span>

          </div>

        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-800 mb-6">

          {TABS.map((tab) => (

            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 text-sm border-b-2 transition-all ${
                activeTab === tab.id
                  ? "border-violet-500 text-violet-400"
                  : "border-transparent text-gray-500 hover:text-gray-300"
              }`}
            >
              {tab.label}
            </button>

          ))}

        </div>

        {/* Panels */}
        <div>

          {activeTab === "overview" && <RuntimeDashboard />}

          {activeTab === "analytics" && (

            <div className="space-y-6">

              <LatencyChart />

              <TokenUsageChart />

            </div>

          )}

          {activeTab === "routing" && <ModelRouting />}

          {activeTab === "logs" && <ActivityLogs />}

        </div>

      </div>

    </div>
  );
}

