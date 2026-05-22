const logs = [
  {
    time: "2:10 PM",
    event: "Question Generated",
    model: "GPT-4",
    status: "Success",
  },
  {
    time: "2:12 PM",
    event: "Fallback Activated",
    model: "Claude",
    status: "Warning",
  },
  {
    time: "2:14 PM",
    event: "Latency Spike",
    model: "GPT-4",
    status: "Critical",
  },
  {
    time: "2:16 PM",
    event: "Session Analytics Updated",
    model: "Gemini",
    status: "Success",
  },
];

function ActivityLogs() {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 overflow-x-auto">

      <h2 className="text-2xl font-semibold mb-6">
        Runtime Activity Logs
      </h2>

      <table className="w-full text-left">

        <thead>
          <tr className="border-b border-gray-800 text-gray-400 text-sm">

            <th className="pb-3">Time</th>

            <th className="pb-3">Event</th>

            <th className="pb-3">Model</th>

            <th className="pb-3">Status</th>

          </tr>
        </thead>

        <tbody>

          {logs.map((log, index) => (
            <tr
              key={index}
              className="border-b border-gray-800"
            >

              <td className="py-4 text-gray-300">
                {log.time}
              </td>

              <td className="py-4 text-white">
                {log.event}
              </td>

              <td className="py-4 text-violet-400">
                {log.model}
              </td>

              <td className="py-4">
                <span
                className={`px-3 py-1 rounded-full text-sm font-medium
                ${
                    log.status === "Success"
                    ? "bg-green-500/20 text-green-400"
                    : log.status === "Warning"
                    ? "bg-yellow-500/20 text-yellow-400"
                    : "bg-red-500/20 text-red-400"
                }`}
                >
                {log.status}
                </span>
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default ActivityLogs;
