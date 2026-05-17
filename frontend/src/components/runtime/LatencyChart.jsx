import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", latency: 2.1 },
  { day: "Tue", latency: 2.5 },
  { day: "Wed", latency: 1.9 },
  { day: "Thu", latency: 3.2 },
  { day: "Fri", latency: 2.7 },
  { day: "Sat", latency: 2.0 },
  { day: "Sun", latency: 1.8 },
];

function LatencyChart() {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">

      <h2 className="text-2xl font-semibold mb-6">
        AI Response Latency
      </h2>

      <div className="h-[350px]">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart data={data}>

            <XAxis
              dataKey="day"
              stroke="#9CA3AF"
            />

            <YAxis stroke="#9CA3AF" />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="latency"
              stroke="#8B5CF6"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default LatencyChart;

