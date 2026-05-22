function FlowCard({ title }) {
  return (
    <div className="bg-violet-500/10 border border-violet-500/20 rounded-xl px-6 py-4 text-center">
      <p className="font-medium text-violet-300">
        {title}
      </p>
    </div>
  );
}

function Arrow() {
  return (
    <div className="text-3xl text-gray-500">
      ↓
    </div>
  );
}

function ModelRouting() {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">

      <h2 className="text-2xl font-semibold mb-8">
        AI Model Routing Flow
      </h2>

      <div className="flex flex-col items-center gap-4">

        <FlowCard title="User Interview Request" />

        <Arrow />

        <FlowCard title="Resume Parsing Engine" />

        <Arrow />

        <FlowCard title="GPT-4 Runtime Processing" />

        <Arrow />

        <FlowCard title="Latency + Token Monitoring" />

        <Arrow />

        <FlowCard title="Feedback & Analytics Engine" />

      </div>

    </div>
  );
}

export default ModelRouting;

