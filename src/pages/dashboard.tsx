import MetricsGrid from "../components/Dashboard/MetricsGrid";
import Loading from "../components/Loading";
import ContributionChart from "../components/ContributionChart";
import { useDashboardQuery } from "../services/managementApi";
import { QueryError } from "../components/Platform/QueryError";
const Dashboard = () => {
  const { data, isLoading, error, refetch } = useDashboardQuery();
  if (isLoading) return <Loading />;
  if (error) return <QueryError error={error} retry={refetch} />;
  if (!data) return null;
  return (
    <div className="space-y-8">
      <MetricsGrid metrics={data.data.metrics} />
      <ContributionChart chart={data.data.chart} />
    </div>
  );
};
export default Dashboard;
