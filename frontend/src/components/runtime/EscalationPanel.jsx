function EscalationPanel() {

  const alerts = [
    "Latency spike detected in GPT-4 requests",
    "Fallback model activated",
    "High token usage warning",
    "API retry triggered",
  ];

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">

      <h2 className="text-xl font-semibold mb-5 text-amber-400">
        Escalation Monitor
      </h2>

      <div className="space-y-4">

        {alerts.map((alert, index) => (
          <div
            key={index}
            className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4"
          >

            <p className="text-sm text-amber-300">
              ⚠ {alert}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default EscalationPanel;

