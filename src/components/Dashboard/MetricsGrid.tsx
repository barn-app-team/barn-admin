import type { DashboardData } from "../../services/platformTypes";
import formatCurrency from "../../util/formatCurrency";

type MetricsGridProps = {
  metrics: DashboardData["metrics"];
};

export default function MetricsGrid({ metrics }: MetricsGridProps) {
  const cards = [
    { label: "Total Users", value: metrics.users.total },
    { label: "Active Users", value: metrics.users.active },
    { label: "Inactive Users", value: metrics.users.inactive },
    { label: "Total Number of Barns", value: metrics.barns.total },
    {
      label: "Public Barns",
      value: metrics.barns.public.count,
      amount: metrics.barns.public.value,
    },
    {
      label: "Private Barns",
      value: metrics.barns.private.count,
      amount: metrics.barns.private.value,
    },
  ];

  return (
    <section
      aria-label="Platform metrics"
      className="grid gap-6 lg:grid-cols-3"
    >
      {cards.map((card) => (
        <article key={card.label} className="rounded-xl bg-white p-4 py-6">
          <p className="text-xs text-gray-400">{card.label}</p>
          <p className="pt-2 text-2xl font-bold">
            {card.value.toLocaleString("en-NG")}
          </p>
          {card.amount !== undefined && (
            <p className="pt-2 text-sm text-gray-600">
              Target value: {formatCurrency(card.amount)}
            </p>
          )}
        </article>
      ))}
    </section>
  );
}
