import { useEffect, useState } from "react";

function Card({ title, value, color }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 shadow-lg">
      <p className="text-sm text-gray-400 mb-2">
        {title}
      </p>

      <h2 className={`text-3xl font-bold ${color}`}>
        {value}
      </h2>
    </div>
  );
}

function StatsCards() {

  const [sessions, setSessions] = useState(128);

  useEffect(() => {

    const interval = setInterval(() => {
      setSessions((prev) => prev + 1);
    }, 4000);

    return () => clearInterval(interval);

  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

      <Card
        title="Total Sessions"
        value={sessions}
        color="text-white"
      />

      <Card
        title="Avg Latency"
        value="2.4s"
        color="text-violet-400"
      />

      <Card
        title="Token Usage"
        value="14.5K"
        color="text-blue-400"
      />

      <Card
        title="Escalations"
        value="8"
        color="text-amber-400"
      />

    </div>
  );
}

export default StatsCards;