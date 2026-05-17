import StatsCards from "./StatsCards";
import TokenTracker from "./TokenTracker";
import EscalationPanel from "./EscalationPanel";
import ApiHealth from "./ApiHealth";

function RuntimeDashboard() {
  return (
    <div className="space-y-6">

      <StatsCards />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <TokenTracker />

        <EscalationPanel />

        <ApiHealth />

      </div>

    </div>
  );
}

export default RuntimeDashboard;

