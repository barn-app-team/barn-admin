import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import type { ChartOptions } from "chart.js";
import type { DashboardData } from "../services/platformTypes";
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);
const ContributionChart = ({ chart }: { chart: DashboardData["chart"] }) => {
  const colors = ["#4285f4", "#F56630", "#36a890"];
  const data = {
    labels: chart.months,
    datasets: chart.datasets.map((dataset, index) => ({
      ...dataset,
      backgroundColor: colors[index % colors.length],
      yAxisID: dataset.label === "Total Contributions" ? "amount" : "count",
    })),
  };
  const options: ChartOptions<"bar"> = {
    responsive: true,
    plugins: {
      title: { display: true, text: "Registrations, Barns and Contributions" },
    },
    scales: {
      count: { beginAtZero: true, title: { display: true, text: "Count" } },
      amount: {
        beginAtZero: true,
        position: "right",
        grid: { drawOnChartArea: false },
        title: { display: true, text: "Contributions (NGN)" },
      },
    },
  };
  return (
    <div className="rounded-xl bg-white p-4">
      <Bar
        role="img"
        aria-label="Monthly user registrations, barns created, and total contributions"
        data={data}
        options={options}
      />
    </div>
  );
};
export default ContributionChart;
