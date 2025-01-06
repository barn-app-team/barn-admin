const Header = ({ stats }: { stats: any }) => {
  return (
    <section className="grid lg:grid-cols-3 gap-6">
      <aside className="bg-white p-4 py-6 rounded-xl flex flex-col justify-between">
        <p className="text-xs text-[#98A2B3]">Total Users</p>
        <h2 className="text-2xl font-bold pt-2 ">
          {stats.total_orders_overall.toLocaleString()}
        </h2>
      </aside>

      <aside className="bg-white p-4 py-6 rounded-xl flex flex-col justify-between">
        <p className="text-xs text-[#98A2B3]">Active Users</p>
        <h2 className="text-2xl font-bold pt-2 ">
          {stats.recipients.toLocaleString()}
        </h2>
      </aside>

      <aside className="bg-white p-4 py-6 rounded-xl flex flex-col justify-between">
        <p className="text-xs text-[#98A2B3]">Inactive Users</p>
        <h2 className="text-2xl font-bold pt-2 ">
          {stats.recipients.toLocaleString()}
        </h2>
      </aside>
      {/* 
      <aside className="bg-white p-4 py-6 rounded-xl flex flex-col justify-between">
        <p className="text-xs text-[#98A2B3]">Number of Barns created</p>
        <h2 className="text-2xl font-bold pt-2 ">
          {stats.donors.toLocaleString()}
        </h2>
      </aside> */}

      <aside className="bg-white p-4 py-6 rounded-xl flex flex-col justify-between">
        <p className="text-xs text-[#98A2B3]">Total Number of Barns</p>
        <h2 className="text-2xl font-bold pt-2 ">
          {stats.donors.toLocaleString()}
        </h2>
      </aside>

      <aside className="bg-white p-4 py-6 rounded-xl flex flex-col justify-between">
        <p className="text-xs text-[#98A2B3]">Public Barns</p>
        <h2 className="text-2xl font-bold pt-2 ">NGN 5,000</h2>
      </aside>

      <aside className="bg-white p-4 py-6 rounded-xl flex flex-col justify-between">
        <p className="text-xs text-[#98A2B3]">Private Barns</p>
        <h2 className="text-2xl font-bold pt-2 ">NGN 5,000</h2>
      </aside>
    </section>
  );
};

export default Header;
