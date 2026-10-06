import { useListFilters } from "../hooks/useListFilters";
import { PlatformList } from "../components/Platform/List";
import { usePlatformPayoutsQuery } from "../services/managementApi";
import formatCurrency from "../util/formatCurrency";
import { formatDate } from "../util/formatDate";
import StatusBadge from "../components/StatusBadge";
import { formatLabel } from "../util/formatLabel";
const Payouts = () => {
  const { filters, requestFilters, change, setPage } = useListFilters();
  const { currentData, isLoading, error, refetch } =
    usePlatformPayoutsQuery(requestFilters);
  return (
    <PlatformList
      title="Payouts"
      data={currentData?.data}
      isLoading={isLoading}
      error={error}
      refetch={refetch}
      filters={filters}
      onFiltersChange={change}
      onPageChange={setPage}
      statuses={["successful", "pending", "failed"]}
      amounts
      columns={[
        "Reference",
        "User",
        "Provider",
        "Credited amount",
        "Total amount",
        "Charge",
        "Date",
        "Status",
      ]}
      detailPath="/payouts"
      cells={(payout) => [
        payout.reference,
        payout.user?.name || "—",
        payout.provider ? formatLabel(payout.provider) : "—",
        formatCurrency(payout.amount_credited),
        formatCurrency(payout.total_amount),
        formatCurrency(payout.charge),
        formatDate(payout.created_at),
        <StatusBadge value={payout.status} />,
      ]}
    />
  );
};
export default Payouts;
