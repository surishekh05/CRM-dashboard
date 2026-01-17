import LeadsTable from "../components/LeadsTable";
import AnalyticsCards from "../components/AnalyticsCards";

export default function Dashboard() {
  return (
    <div className="p-6">
      <AnalyticsCards />
      <LeadsTable />
    </div>
  );
}
