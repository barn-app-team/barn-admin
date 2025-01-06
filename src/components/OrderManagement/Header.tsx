const Header = ({ ordersStats }: { ordersStats: OrdersStats }) => {
  return (
    <section className="grid lg:grid-cols-4 gap-6">
      <aside className="bg-white p-4 py-6 rounded-xl flex flex-col justify-between">
        <p className="text-xs text-[#667185]">Total Daily Order</p>
        <h2 className="text-2xl font-bold pt-2">
          {ordersStats.total_orders_today.toLocaleString()}
        </h2>
      </aside>

      <aside className="bg-white p-4 py-6 rounded-xl flex flex-col justify-between">
        <p className="text-xs text-[#667185]">Total Weekly Orders</p>
        <h2 className="text-2xl font-bold pt-2">
          {ordersStats.total_orders_weekly.toLocaleString()}
        </h2>
      </aside>

      <aside className="bg-white p-4 py-6 rounded-xl flex flex-col justify-between">
        <p className="text-xs">Total Reoccurring Orders</p>
        <h2 className="text-2xl font-bold pt-2">
          {ordersStats.total_reoccurring_orders.toLocaleString()}
        </h2>
      </aside>

      <aside className="bg-white p-4 py-6 rounded-xl flex flex-col justify-between">
        <p className="text-xs">Total Orders Overall</p>
        <h2 className="text-2xl font-bold pt-2">
          {ordersStats.total_orders_overall.toLocaleString()}
        </h2>
      </aside>
    </section>
  );
};

export default Header;
