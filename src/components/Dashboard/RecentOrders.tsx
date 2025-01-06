import { IconChevronRight } from "@tabler/icons-react";
import { Link } from "react-router-dom";

import Orders from "../Orders";

const RecentOrders = ({ data }: { data: Order[] }) => {
  return (
    <section>
      <div className="flex justify-between items-center">
        <p className="font-bold">Recent Transactions</p>

        <Link
          to="/orders"
          className="flex items-center gap-1 text-[var(--primary-color)] text-sm hover:underline underline-offset-2"
        >
          See All
          <IconChevronRight />
        </Link>
      </div>

      <div>
        <Orders orders={data} pagination={false} />
      </div>
    </section>
  );
};

export default RecentOrders;
