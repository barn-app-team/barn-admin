import { useEffect, useState } from "react";
import Header from "../components/Dashboard/Header";
// import NewUsers from "../components/Dashboard/NewUsers";
// import RecentOrders from "../components/Dashboard/RecentOrders";
// import EmptyState from "../components/EmptyState";
import Loading from "../components/Loading";
import useOrders from "../hooks/useOrders";
import { useGetDashboardStatsQuery } from "../services/dashboardApi";
import ContributionChart from "../components/ContributionChart";

const Dashboard = () => {
  const {
    // orders,
    isLoading,
    isFetching,
  } = useOrders();

  const [stats, setStats] = useState({
    donors: 0,
    recipients: 0,
    total_orders_overall: 0,
    total_orders_today: 0,
    total_orders_week: 0,
    total_reoccurring_orders: 0,
    vendors: 0,
  });

  // const [
  //   // newUsers,
  //   setNewUsers,
  // ] = useState<User[]>([]);

  const { data, isLoading: isLoadingStats } = useGetDashboardStatsQuery();

  useEffect(() => {
    if (data) {
      setStats({
        donors: data.data.donors,
        recipients: data.data.recipients,
        total_orders_overall: data.data.total_orders_overall,
        total_orders_today: data.data.total_orders_today,
        total_orders_week: data.data.total_orders_week,
        total_reoccurring_orders: data.data.total_reoccurring_orders,
        vendors: data.data.vendors,
      });

      // setNewUsers(data.data.new_users);
    }
  }, [data]);

  if (isLoading || isFetching || isLoadingStats) {
    return <Loading />;
  }

  return (
    <div className="space-y-8">
      <Header stats={stats} />

      <div className="pt-6"></div>
      <ContributionChart />
      {/* {orders.length > 0 && <RecentOrders data={orders} />} */}
      {/* <RecentOrders data={orders} /> */}
      {/* {newUsers.length > 0 && <NewUsers users={newUsers} />} */}
      {/* <NewUsers users={newUsers} /> */}
      {/* {orders.length === 0 && newUsers.length === 0 && (
        <EmptyState title="Welcome to Barn" />
      )} */}
    </div>
  );
};

export default Dashboard;
