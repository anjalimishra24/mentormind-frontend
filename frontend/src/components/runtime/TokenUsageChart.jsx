import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { model: "GPT-4", tokens: 8200 },
  { model: "Claude", tokens: 4100 },
  { model: "Gemini", tokens: 2200 },
];

function TokenUsageChart() {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">

      <h2 className="text-2xl font-semibold mb-6">
        Token Usage Analytics
      </h2>

      <div className="h-[350px]">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart data={data}>

            <XAxis
              dataKey="model"
              stroke="#9CA3AF"
            />

            <YAxis stroke="#9CA3AF" />

            <Tooltip />

            <Bar
              dataKey="tokens"
              fill="#8B5CF6"
              radius={[8, 8, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default TokenUsageChart;
